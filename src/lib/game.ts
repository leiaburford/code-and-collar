import { QUESTION_BY_ID } from "@/data/questions";
import { sql } from "@/lib/db";
import {
  choiceOrder,
  dailyQuestionIds,
  gradeChoice,
  publicQuestion,
  type PublicQuestion,
} from "@/lib/daily";
import { newId, type PlayerRow } from "@/lib/auth";
import {
  JURISDICTION_LABEL,
  maxDepthFromResults,
  tierForDepth,
  type DepthTier,
} from "@/lib/depths";
import { rankForXp } from "@/lib/ranks";
import {
  computeRunTimeBonus,
  RUN_DURATION_MS,
  RUN_DURATION_SECONDS,
  scoreAnswer,
  xpForCompletedRun,
} from "@/lib/scoring";
import { ctDate, dayNumber, msUntilNextMidnightCT, previousCtDate } from "@/lib/time";

export type AnswerRecord = {
  index: number;
  choice: number | null;
  correct: boolean;
  points: number;
  speedBonus: number;
  timedOut: boolean;
};

export type RunRow = {
  id: string;
  player_id: string;
  play_date: string;
  status: string;
  current_index: number;
  score: number;
  correct_count: number;
  run_streak: number;
  best_run_streak: number;
  question_ids: string;
  choice_orders: string;
  answers: string;
  question_started_at: string | Date | null;
  started_at: string | Date;
  completed_at: string | Date | null;
};

function parseJson<T>(value: string, fallback: T): T {
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

function toMs(value: string | Date | null): number {
  if (!value) return Date.now();
  return new Date(value).getTime();
}

export function todayMeta() {
  const date = ctDate();
  return {
    date,
    dayNumber: dayNumber(date),
    msUntilReset: msUntilNextMidnightCT(),
    runDurationSeconds: RUN_DURATION_SECONDS,
  };
}

async function getRun(playerId: string, date: string): Promise<RunRow | null> {
  const rows = await sql<RunRow>(
    "select * from daily_runs where player_id = $1 and play_date = $2",
    [playerId, date],
  );
  return rows[0] ?? null;
}

function ordersFor(date: string, ids: string[]): number[][] {
  return ids.map((id) => choiceOrder(date, id));
}

function runRemainingMs(run: RunRow): number {
  const elapsed = Date.now() - toMs(run.started_at);
  return Math.max(0, RUN_DURATION_MS - elapsed);
}

async function finalizePlayerCompletion(
  player: PlayerRow,
  date: string,
  finalScore: number,
): Promise<{ playerAfter: PlayerRow; xpGained: number; streakAfter: number; previousRank: string }> {
  const previousRank = rankForXp(player.xp).name;
  const yesterday = previousCtDate(date);
  const streakAfter = player.last_completed_date === yesterday ? player.streak + 1 : 1;
  const xpGained = xpForCompletedRun(finalScore, streakAfter);
  const rows = await sql<PlayerRow>(
    `update players
        set xp = xp + $1,
            streak = $2,
            last_completed_date = $3
      where id = $4
      returning *`,
    [xpGained, streakAfter, date, player.id],
  );
  return {
    playerAfter: rows[0] ?? player,
    xpGained,
    streakAfter,
    previousRank,
  };
}

async function autoExpireIfNeeded(player: PlayerRow, run: RunRow): Promise<{ player: PlayerRow; run: RunRow }> {
  if (run.status !== "in_progress") return { player, run };
  const elapsed = Date.now() - toMs(run.started_at);
  if (elapsed <= RUN_DURATION_MS + 1500) return { player, run };

  const answers = parseJson<AnswerRecord[]>(run.answers, []);
  const filled: AnswerRecord[] = [...answers];
  for (let i = filled.length; i < 9; i += 1) {
    filled.push({
      index: i,
      choice: null,
      correct: false,
      points: 0,
      speedBonus: 0,
      timedOut: true,
    });
  }
  const updated = await sql<RunRow>(
    `update daily_runs
        set current_index = 9,
            run_streak = 0,
            answers = $1,
            status = 'completed',
            completed_at = now()
      where id = $2 and status = 'in_progress'
      returning *`,
    [JSON.stringify(filled), run.id],
  );
  if (!updated[0]) {
    const fresh = await getRun(player.id, run.play_date);
    return { player, run: fresh ?? run };
  }
  const { playerAfter } = await finalizePlayerCompletion(player, run.play_date, updated[0].score);
  return { player: playerAfter, run: updated[0] };
}

export async function startOrResume(player: PlayerRow) {
  if (!player.display_name) {
    return { error: "Choose a display name before starting today's run.", status: 400 as const };
  }
  const date = ctDate();
  let run = await getRun(player.id, date);
  if (!run) {
    const ids = dailyQuestionIds(date);
    const orders = ordersFor(date, ids);
    const id = newId();
    await sql(
      `insert into daily_runs
        (id, player_id, play_date, status, current_index, question_ids, choice_orders, question_started_at)
       values ($1, $2, $3, 'in_progress', 0, $4, $5, now())
       on conflict (player_id, play_date) do nothing`,
      [id, player.id, date, JSON.stringify(ids), JSON.stringify(orders)],
    );
    run = await getRun(player.id, date);
  }
  if (!run) return { error: "Could not start today's run.", status: 500 as const };
  const checked = await autoExpireIfNeeded(player, run);
  return { run: await snapshot(checked.player, checked.run) };
}

export async function snapshot(player: PlayerRow, run: RunRow) {
  const ids = parseJson<string[]>(run.question_ids, []);
  const orders = parseJson<number[][]>(run.choice_orders, []);
  const answers = parseJson<AnswerRecord[]>(run.answers, []);
  const meta = todayMeta();
  const base = {
    date: meta.date,
    dayNumber: meta.dayNumber,
    msUntilReset: meta.msUntilReset,
    runDurationMs: RUN_DURATION_MS,
    status: run.status,
    score: run.score,
    correctCount: run.correct_count,
    runStreak: run.run_streak,
    bestRunStreak: run.best_run_streak,
    answered: answers.length,
    results: answers.map((answer) => ({
      index: answer.index,
      correct: answer.correct,
      timedOut: answer.timedOut,
    })),
  };
  if (run.status === "completed") {
    return {
      ...base,
      question: null,
      remainingMs: 0,
      summary: await completedSummary(player, run),
    };
  }
  const index = run.current_index;
  const question = publicQuestion(run.play_date, ids[index], index, orders[index]);
  const remainingMs = runRemainingMs(run);
  return { ...base, question, remainingMs, summary: null };
}

export async function submitAnswer(player: PlayerRow, choice: number | null, timedOut: boolean) {
  const date = ctDate();
  const run = await getRun(player.id, date);
  if (!run) return { error: "Start today's run first.", status: 400 as const };
  if (run.status === "completed") return { error: "Today's run is already complete.", status: 409 as const };

  const ids = parseJson<string[]>(run.question_ids, []);
  const orders = parseJson<number[][]>(run.choice_orders, []);
  const answers = parseJson<AnswerRecord[]>(run.answers, []);
  const index = run.current_index;
  if (index < 0 || index > 8 || answers.length !== index) {
    return { error: "This question is no longer open.", status: 409 as const };
  }

  const question = QUESTION_BY_ID.get(ids[index]);
  if (!question) return { error: "Question missing.", status: 500 as const };

  const elapsed = Date.now() - toMs(run.started_at);
  const expired = elapsed > RUN_DURATION_MS + 1500;
  const missedClock = timedOut || expired;
  const validChoice = typeof choice === "number" && Number.isInteger(choice) && choice >= 0 && choice <= 3;
  if (!missedClock && !validChoice) return { error: "Choose an answer.", status: 400 as const };

  const remainingMs = Math.max(0, RUN_DURATION_MS - elapsed);

  // If the full-run clock expired, conclude the entire run cleanly right away
  if (missedClock) {
    const nextAnswers: AnswerRecord[] = [...answers];
    for (let i = index; i < 9; i += 1) {
      nextAnswers.push({
        index: i,
        choice: null,
        correct: false,
        points: 0,
        speedBonus: 0,
        timedOut: true,
      });
    }
    const updated = await sql<RunRow>(
      `update daily_runs
          set current_index = 9,
              run_streak = 0,
              answers = $1,
              status = 'completed',
              completed_at = now()
        where id = $2 and current_index = $3 and status = 'in_progress'
        returning *`,
      [JSON.stringify(nextAnswers), run.id, index],
    );
    if (!updated[0]) return { error: "This question was already answered.", status: 409 as const };

    const { playerAfter, xpGained, streakAfter, previousRank } = await finalizePlayerCompletion(
      player,
      date,
      updated[0].score,
    );
    const fresh = await snapshot(playerAfter, updated[0]);
    const tier = tierForDepth(question.depth);
    return {
      feedback: {
        correct: false,
        timedOut: true,
        runTimedOut: true,
        correctIndex: orders[index].indexOf(question.answer),
        citation: question.citation,
        explanation: question.explanation,
        depth: question.depth,
        depthName: tier.name,
        depthEmoji: tier.emoji,
        jurisdictionLabel: JURISDICTION_LABEL[question.jurisdiction],
        points: 0,
        timeBonus: 0,
        multiplier: 1,
        runStreak: 0,
        score: updated[0].score,
        completed: true,
        xpGained,
        streak: streakAfter,
        rank: rankForXp(playerAfter.xp).name,
        previousRank,
        leveledUp: rankForXp(playerAfter.xp).name !== previousRank,
      },
      state: fresh,
    };
  }

  const correct = gradeChoice(question, orders[index], choice as number);
  const nextStreak = correct ? run.run_streak + 1 : 0;
  const scored = scoreAnswer({
    depth: question.depth,
    correct,
    streakAfterAnswer: nextStreak,
  });

  const nextIndex = index + 1;
  const completed = nextIndex >= 9;
  const nextCorrect = run.correct_count + (correct ? 1 : 0);
  const timeBonus = completed ? computeRunTimeBonus(remainingMs, nextCorrect) : 0;

  const record: AnswerRecord = {
    index,
    choice,
    correct,
    points: scored.points,
    speedBonus: timeBonus,
    timedOut: false,
  };
  const nextAnswers = [...answers, record];
  const nextScore = run.score + scored.points + timeBonus;
  const best = Math.max(run.best_run_streak, nextStreak);

  const updated = await sql<RunRow>(
    `update daily_runs
        set current_index = $1,
            score = $2,
            correct_count = $3,
            run_streak = $4,
            best_run_streak = $5,
            answers = $6,
            status = $7,
            question_started_at = case when $8 then question_started_at else now() end,
            completed_at = case when $8 then now() else completed_at end
      where id = $9 and current_index = $10 and status = 'in_progress'
      returning *`,
    [
      nextIndex,
      nextScore,
      nextCorrect,
      nextStreak,
      best,
      JSON.stringify(nextAnswers),
      completed ? "completed" : "in_progress",
      completed,
      run.id,
      index,
    ],
  );
  if (!updated[0]) return { error: "This question was already answered.", status: 409 as const };

  let playerAfter = player;
  let xpGained = 0;
  let streakAfter = player.streak;
  let previousRank: string = rankForXp(player.xp).name;
  if (completed) {
    const fin = await finalizePlayerCompletion(player, date, nextScore);
    playerAfter = fin.playerAfter;
    xpGained = fin.xpGained;
    streakAfter = fin.streakAfter;
    previousRank = fin.previousRank;
  }

  const fresh = await snapshot(playerAfter, updated[0]);
  const tier = tierForDepth(question.depth);
  return {
    feedback: {
      correct,
      timedOut: false,
      runTimedOut: false,
      correctIndex: orders[index].indexOf(question.answer),
      citation: question.citation,
      explanation: question.explanation,
      depth: question.depth,
      depthName: tier.name,
      depthEmoji: tier.emoji,
      jurisdictionLabel: JURISDICTION_LABEL[question.jurisdiction],
      points: scored.points,
      timeBonus,
      multiplier: scored.multiplier,
      runStreak: nextStreak,
      score: nextScore,
      completed,
      xpGained,
      streak: streakAfter,
      rank: rankForXp(playerAfter.xp).name,
      previousRank,
      leveledUp: rankForXp(playerAfter.xp).name !== previousRank,
    },
    state: fresh,
  };
}

export async function reviewToday(player: PlayerRow) {
  const date = ctDate();
  const run = await getRun(player.id, date);
  if (!run || run.status !== "completed") {
    return { error: "Finish today's run to review answers.", status: 403 as const };
  }
  const ids = parseJson<string[]>(run.question_ids, []);
  const orders = parseJson<number[][]>(run.choice_orders, []);
  const answers = parseJson<AnswerRecord[]>(run.answers, []);
  return {
    date,
    dayNumber: dayNumber(date),
    items: ids.map((id, index) => {
      const question = QUESTION_BY_ID.get(id)!;
      const tier = tierForDepth(question.depth);
      const order = orders[index];
      const answer = answers[index];
      return {
        index,
        depth: question.depth,
        depthName: tier.name,
        depthMeters: tier.meters,
        depthEmoji: tier.emoji,
        rarityLabel: tier.rarityLabel,
        rarityPercent: tier.rarityPercent,
        jurisdiction: question.jurisdiction,
        jurisdictionLabel: JURISDICTION_LABEL[question.jurisdiction],
        category: question.category,
        prompt: question.prompt,
        choices: order.map((choiceIndex) => question.choices[choiceIndex]),
        selectedIndex: answer?.choice ?? null,
        correctIndex: order.indexOf(question.answer),
        correct: answer?.correct ?? false,
        timedOut: answer?.timedOut ?? false,
        points: answer?.points ?? 0,
        citation: question.citation,
        explanation: question.explanation,
      };
    }),
  };
}

async function completedSummary(player: PlayerRow, run: RunRow) {
  const board = await todayLeaderboard(null);
  const rank = board.entries.findIndex((entry) => entry.playerId === player.id) + 1;
  const answers = parseJson<AnswerRecord[]>(run.answers, []);
  const maxDepth: DepthTier | null = maxDepthFromResults(answers);
  const timedOutRun = answers.some((a) => a.timedOut);
  const rawElapsed = run.completed_at
    ? Math.max(0, toMs(run.completed_at) - toMs(run.started_at))
    : RUN_DURATION_MS;
  const elapsedMs = timedOutRun ? RUN_DURATION_MS : Math.min(RUN_DURATION_MS, rawElapsed);
  const timeRemainingMs = Math.max(0, RUN_DURATION_MS - elapsedMs);
  const timeBonus = answers.reduce((sum, a) => sum + (a.speedBonus ?? 0), 0);

  return {
    score: run.score,
    correctCount: run.correct_count,
    bestRunStreak: run.best_run_streak,
    rank: rank > 0 ? rank : null,
    field: board.entries.length,
    streak: player.streak,
    xp: player.xp,
    rankName: rankForXp(player.xp).name,
    results: answers.map((answer) => answer.correct),
    timedOutRun,
    elapsedMs,
    timeRemainingMs,
    timeBonus,
    maxDepth: maxDepth
      ? {
          level: maxDepth.level,
          name: maxDepth.name,
          subtitle: maxDepth.subtitle,
          meters: maxDepth.meters,
          rarityLabel: maxDepth.rarityLabel,
          rarityPercent: maxDepth.rarityPercent,
          emoji: maxDepth.emoji,
        }
      : null,
  };
}

export async function todayState(player: PlayerRow | null) {
  const meta = todayMeta();
  if (!player) return { ...meta, player: null, run: null };
  const run = await getRun(player.id, meta.date);
  let activePlayer = player;
  let activeRun = run;
  if (run) {
    const checked = await autoExpireIfNeeded(player, run);
    activePlayer = checked.player;
    activeRun = checked.run;
  }
  return {
    ...meta,
    player: {
      displayName: activePlayer.display_name,
      school: activePlayer.school,
      xp: activePlayer.xp,
      streak: activePlayer.streak,
      rank: rankForXp(activePlayer.xp),
    },
    run: activeRun ? await snapshot(activePlayer, activeRun) : null,
  };
}

type BoardEntry = {
  playerId: string;
  displayName: string;
  school: string | null;
  score: number;
  correctCount: number;
  xp: number;
  streak: number;
  rankName: string;
  sample: boolean;
  you: boolean;
};

function sampleTodayScore(date: string, playerId: string): { score: number; correctCount: number } {
  let hash = 0;
  const key = `${date}:${playerId}`;
  for (let i = 0; i < key.length; i += 1) hash = (hash * 33 + key.charCodeAt(i)) >>> 0;
  return { score: 780 + (hash % 1120), correctCount: 4 + (hash % 6) };
}

export async function todayLeaderboard(viewerId: string | null, school?: string | null) {
  const date = ctDate();
  const real = await sql<{
    player_id: string;
    display_name: string;
    school: string | null;
    score: number;
    correct_count: number;
    xp: number;
    streak: number;
    completed_at: string;
  }>(
    `select r.player_id, p.display_name, p.school, r.score, r.correct_count, p.xp, p.streak, r.completed_at
       from daily_runs r
       join players p on p.id = r.player_id
      where r.play_date = $1 and r.status = 'completed' and p.is_sample = false and p.display_name is not null
      order by r.score desc, r.completed_at asc`,
    [date],
  );
  const samples = await sql<PlayerRow>("select * from players where is_sample = true");
  const entries: BoardEntry[] = [
    ...real.map((row) => ({
      playerId: row.player_id,
      displayName: row.display_name,
      school: row.school,
      score: row.score,
      correctCount: row.correct_count,
      xp: row.xp,
      streak: row.streak,
      rankName: rankForXp(row.xp).name,
      sample: false,
      you: row.player_id === viewerId,
    })),
    ...samples.map((row) => {
      const sample = sampleTodayScore(date, row.id);
      return {
        playerId: row.id,
        displayName: row.display_name ?? "Sample classmate",
        school: row.school,
        score: sample.score,
        correctCount: sample.correctCount,
        xp: row.xp,
        streak: row.streak,
        rankName: rankForXp(row.xp).name,
        sample: true,
        you: false,
      };
    }),
  ]
    .filter((entry) => !school || school === "All" || entry.school === school)
    .sort((a, b) => b.score - a.score || a.displayName.localeCompare(b.displayName));

  return { date, dayNumber: dayNumber(date), entries };
}

export async function allTimeLeaderboard(viewerId: string | null, school?: string | null) {
  const rows = await sql<PlayerRow>(
    `select * from players
      where display_name is not null
        and (is_sample = true or xp > 0 or last_completed_date is not null)
      order by xp desc, display_name asc`,
  );
  const entries: BoardEntry[] = rows
    .filter((row) => !school || school === "All" || row.school === school)
    .map((row) => ({
      playerId: row.id,
      displayName: row.display_name ?? "Player",
      school: row.school,
      score: row.xp,
      correctCount: 0,
      xp: row.xp,
      streak: row.streak,
      rankName: rankForXp(row.xp).name,
      sample: row.is_sample,
      you: row.id === viewerId,
    }));
  return { entries };
}

export type { PublicQuestion };
