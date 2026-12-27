import { QUESTION_BY_ID } from "@/data/questions";
import { sql } from "@/lib/db";
import { choiceOrder, dailyQuestionIds, gradeChoice, publicQuestion, type PublicQuestion } from "@/lib/daily";
import { newId, type PlayerRow } from "@/lib/auth";
import { rankForXp } from "@/lib/ranks";
import { BENCH_SECONDS, scoreAnswer, xpForCompletedRun } from "@/lib/scoring";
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

function startedAtMs(value: string | Date | null): number {
  if (!value) return Date.now();
  return new Date(value).getTime();
}

export function todayMeta() {
  const date = ctDate();
  return {
    date,
    dayNumber: dayNumber(date),
    msUntilReset: msUntilNextMidnightCT(),
  };
}

async function getRun(playerId: string, date: string): Promise<RunRow | null> {
  const rows = await sql<RunRow>("select * from daily_runs where player_id = $1 and play_date = $2", [playerId, date]);
  return rows[0] ?? null;
}

function ordersFor(date: string, ids: string[]): number[][] {
  return ids.map((id) => choiceOrder(date, id));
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
  return { run: await snapshot(player, run) };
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
    status: run.status,
    score: run.score,
    correctCount: run.correct_count,
    runStreak: run.run_streak,
    bestRunStreak: run.best_run_streak,
    answered: answers.length,
    results: answers.map((answer) => ({ index: answer.index, correct: answer.correct })),
  };
  if (run.status === "completed") {
    return { ...base, question: null, remainingMs: null, summary: await completedSummary(player, run) };
  }
  const index = run.current_index;
  const question = publicQuestion(run.play_date, ids[index], index, orders[index]);
  const elapsed = Date.now() - startedAtMs(run.question_started_at);
  const remainingMs = question.timed ? Math.max(0, BENCH_SECONDS * 1000 - elapsed) : null;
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

  const elapsed = Date.now() - startedAtMs(run.question_started_at);
  const bench = question.round === "bench";
  const expired = bench && elapsed > BENCH_SECONDS * 1000 + 1500;
  const missedClock = timedOut || expired;
  const validChoice = typeof choice === "number" && Number.isInteger(choice) && choice >= 0 && choice <= 3;
  if (!missedClock && !validChoice) return { error: "Choose an answer.", status: 400 as const };

  const correct = !missedClock && validChoice ? gradeChoice(question, orders[index], choice) : false;
  const nextStreak = correct ? run.run_streak + 1 : 0;
  const remainingMs = bench ? Math.max(0, BENCH_SECONDS * 1000 - elapsed) : 0;
  const scored = scoreAnswer({
    round: question.round,
    correct,
    streakAfterAnswer: nextStreak,
    remainingMs,
  });

  const record: AnswerRecord = {
    index,
    choice: validChoice ? choice : null,
    correct,
    points: scored.points,
    speedBonus: scored.speedBonus,
    timedOut: missedClock,
  };
  const nextAnswers = [...answers, record];
  const nextIndex = index + 1;
  const completed = nextIndex >= 9;
  const nextScore = run.score + scored.points;
  const nextCorrect = run.correct_count + (correct ? 1 : 0);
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
  const previousRank = rankForXp(player.xp).name;
  if (completed) {
    const yesterday = previousCtDate(date);
    streakAfter = player.last_completed_date === yesterday ? player.streak + 1 : 1;
    xpGained = xpForCompletedRun(nextScore, streakAfter);
    const rows = await sql<PlayerRow>(
      `update players
          set xp = xp + $1,
              streak = $2,
              last_completed_date = $3
        where id = $4
        returning *`,
      [xpGained, streakAfter, date, player.id],
    );
    playerAfter = rows[0] ?? player;
  }

  const fresh = await snapshot(playerAfter, updated[0]);
  return {
    feedback: {
      correct,
      timedOut: missedClock,
      correctIndex: orders[index].indexOf(question.answer),
      citation: question.citation,
      explanation: question.explanation,
      points: scored.points,
      speedBonus: scored.speedBonus,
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
  if (!run || run.status !== "completed") return { error: "Finish today's run to review answers.", status: 403 as const };
  const ids = parseJson<string[]>(run.question_ids, []);
  const orders = parseJson<number[][]>(run.choice_orders, []);
  const answers = parseJson<AnswerRecord[]>(run.answers, []);
  return {
    date,
    dayNumber: dayNumber(date),
    items: ids.map((id, index) => {
      const question = QUESTION_BY_ID.get(id)!;
      const order = orders[index];
      const answer = answers[index];
      return {
        index,
        round: question.round,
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
  return {
    score: run.score,
    correctCount: run.correct_count,
    bestRunStreak: run.best_run_streak,
    rank: rank > 0 ? rank : null,
    field: board.entries.length,
    streak: player.streak,
    xp: player.xp,
    rankName: rankForXp(player.xp).name,
    results: parseJson<AnswerRecord[]>(run.answers, []).map((answer) => answer.correct),
  };
}

export async function todayState(player: PlayerRow | null) {
  const meta = todayMeta();
  if (!player) return { ...meta, player: null, run: null };
  const run = await getRun(player.id, meta.date);
  return {
    ...meta,
    player: {
      displayName: player.display_name,
      school: player.school,
      xp: player.xp,
      streak: player.streak,
      rank: rankForXp(player.xp),
    },
    run: run ? await snapshot(player, run) : null,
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
  return { score: 620 + (hash % 780), correctCount: 4 + (hash % 6) };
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
