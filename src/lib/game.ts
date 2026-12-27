import { PROMPT_BY_ID, RARITY_LABEL, RARITY_RANK, type RarityTier } from "@/data/prompts";
import { sql } from "@/lib/db";
import { dailyPromptIds, featuredPromptIds, isKnownPrompt, publicPrompt, type PublicPrompt } from "@/lib/daily";
import { newId, type PlayerRow } from "@/lib/auth";
import { collarForScore, JURISDICTION_LABEL } from "@/lib/collars";
import { matchAnswer } from "@/lib/match";
import { LAW_SCHOOLS, normalizeSchool, rankForXp } from "@/lib/ranks";
import { playerStats } from "@/lib/stats";
import { QUESTION_DURATION_MS, QUESTION_GRACE_MS, QUESTION_SECONDS, xpForCompletedRun } from "@/lib/scoring";
import { ctDate, dayNumber, msUntilNextMidnightCT, previousCtDate } from "@/lib/time";

export type AnswerRecord = {
  index: number;
  typed: string | null;
  matched: string | null;
  tier: RarityTier | null;
  points: number;
  skipped: boolean;
  timedOut: boolean;
  explanation: string | null;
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
    runDurationSeconds: QUESTION_SECONDS,
    questionSeconds: QUESTION_SECONDS,
  };
}

async function getRun(playerId: string, date: string): Promise<RunRow | null> {
  const rows = await sql<RunRow>(
    "select * from daily_runs where player_id = $1 and play_date = $2",
    [playerId, date],
  );
  return rows[0] ?? null;
}

function questionElapsedMs(run: RunRow): number | null {
  if (!run.question_started_at) return null;
  return Math.max(0, Date.now() - toMs(run.question_started_at));
}

function runRemainingMs(run: RunRow): number {
  const elapsed = questionElapsedMs(run);
  if (elapsed === null) return QUESTION_DURATION_MS;
  return Math.max(0, QUESTION_DURATION_MS - elapsed);
}

function questionExpired(run: RunRow): boolean {
  const elapsed = questionElapsedMs(run);
  if (elapsed === null) return false;
  return elapsed > QUESTION_DURATION_MS + QUESTION_GRACE_MS;
}

type LearningExample = {
  term: string;
  tier: RarityTier;
  tierLabel: string;
  points: number;
  explanation: string;
};

function pickExamples(promptId: string, tiers: RarityTier[], limit: number): LearningExample[] {
  const prompt = PROMPT_BY_ID.get(promptId);
  if (!prompt) return [];
  return prompt.answers
    .filter((answer) => tiers.includes(answer.tier))
    .sort((a, b) => b.points - a.points || a.term.localeCompare(b.term))
    .slice(0, limit)
    .map((answer) => ({
      term: answer.term,
      tier: answer.tier,
      tierLabel: RARITY_LABEL[answer.tier],
      points: answer.points,
      explanation: answer.explanation,
    }));
}

function rarestExamples(promptId: string): LearningExample[] {
  return pickExamples(promptId, ["ultra", "rare"], 3);
}

function exampleGroups(promptId: string) {
  return {
    good: pickExamples(promptId, ["common"], 3),
    better: pickExamples(promptId, ["uncommon", "rare"], 4),
    best: pickExamples(promptId, ["ultra"], 3),
  };
}

async function finalizePlayerCompletion(
  player: PlayerRow,
  date: string,
  finalScore: number,
): Promise<{ playerAfter: PlayerRow; xpGained: number; streakAfter: number }> {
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
  return { playerAfter: rows[0] ?? player, xpGained, streakAfter };
}

async function resetLegacyRun(run: RunRow): Promise<RunRow> {
  const ids = parseJson<string[]>(run.question_ids, []);
  const featured = featuredPromptIds(run.play_date);
  const legacy = ids.length !== 9 || ids.some((id) => !isKnownPrompt(id));
  const missingFeatured = featured.some((id) => !ids.includes(id));
  if (!legacy && !missingFeatured) return run;
  if (run.status === "completed") return run;
  const answers = parseJson<AnswerRecord[]>(run.answers, []);
  let nextIds = dailyPromptIds(run.play_date);
  if (!legacy && missingFeatured && answers.length > 0) {
    const answeredIds = ids.slice(0, answers.length);
    const later = ids.slice(answers.length);
    const missing = featured.filter((id) => !ids.includes(id));
    const updatedLater = [...later];
    let mi = 0;
    for (let i = 0; i < updatedLater.length && mi < missing.length; i += 1) {
      if (!featured.includes(updatedLater[i])) {
        updatedLater[i] = missing[mi];
        mi += 1;
      }
    }
    nextIds = [...answeredIds, ...updatedLater];
  }
  if (!legacy && answers.length > 0) {
    const updated = await sql<RunRow>(
      `update daily_runs
          set question_ids = $1
        where id = $2
        returning *`,
      [JSON.stringify(nextIds), run.id],
    );
    return updated[0] ?? run;
  }
  const updated = await sql<RunRow>(
    `update daily_runs
        set question_ids = $1,
            choice_orders = '[]',
            answers = '[]',
            current_index = 0,
            score = 0,
            correct_count = 0,
            started_at = now(),
            status = 'in_progress'
      where id = $2
      returning *`,
    [JSON.stringify(nextIds), run.id],
  );
  return updated[0] ?? run;
}

async function beginQuestionClock(run: RunRow): Promise<RunRow> {
  if (run.status !== "in_progress" || run.question_started_at) return run;
  const updated = await sql<RunRow>(
    `update daily_runs
        set question_started_at = now()
      where id = $1 and status = 'in_progress' and question_started_at is null
      returning *`,
    [run.id],
  );
  return updated[0] ?? run;
}

async function timeoutCurrentQuestion(player: PlayerRow, run: RunRow): Promise<{ player: PlayerRow; run: RunRow }> {
  const answers = parseJson<AnswerRecord[]>(run.answers, []);
  const index = run.current_index;
  if (index < 0 || index > 8 || answers.length !== index) return { player, run };
  const record: AnswerRecord = {
    index,
    typed: null,
    matched: null,
    tier: null,
    points: 0,
    skipped: false,
    timedOut: true,
    explanation: null,
  };
  const nextAnswers = [...answers, record];
  const nextIndex = index + 1;
  const completed = nextIndex >= 9;
  const updated = await sql<RunRow>(
    `update daily_runs
        set current_index = $1,
            answers = $2,
            status = $3,
            question_started_at = null,
            completed_at = case when $4 then now() else completed_at end
      where id = $5 and current_index = $6 and status = 'in_progress'
      returning *`,
    [nextIndex, JSON.stringify(nextAnswers), completed ? "completed" : "in_progress", completed, run.id, index],
  );
  if (!updated[0]) {
    const fresh = await getRun(player.id, run.play_date);
    return { player, run: fresh ?? run };
  }
  if (!completed) return { player, run: updated[0] };
  const { playerAfter } = await finalizePlayerCompletion(player, run.play_date, updated[0].score);
  return { player: playerAfter, run: updated[0] };
}

async function autoExpireIfNeeded(player: PlayerRow, run: RunRow): Promise<{ player: PlayerRow; run: RunRow }> {
  if (run.status !== "in_progress") return { player, run };
  if (!questionExpired(run)) return { player, run };
  return timeoutCurrentQuestion(player, run);
}

export async function startOrResume(player: PlayerRow) {
  if (!player.display_name) {
    return { error: "Choose a display name before starting today's run.", status: 400 as const };
  }
  const date = ctDate();
  let run = await getRun(player.id, date);
  if (!run) {
    const ids = dailyPromptIds(date);
    const id = newId();
    await sql(
      `insert into daily_runs
        (id, player_id, play_date, status, current_index, question_ids, choice_orders, question_started_at)
       values ($1, $2, $3, 'in_progress', 0, $4, '[]', now())
       on conflict (player_id, play_date) do nothing`,
      [id, player.id, date, JSON.stringify(ids)],
    );
    run = await getRun(player.id, date);
  }
  if (!run) return { error: "Could not start today's run.", status: 500 as const };
  run = await resetLegacyRun(run);
  const checked = await autoExpireIfNeeded(player, run);
  const started = await beginQuestionClock(checked.run);
  return { run: await snapshot(checked.player, started) };
}

function publicResults(answers: AnswerRecord[]) {
  return answers.map((answer) => ({
    index: answer.index,
    matched: Boolean(answer.matched),
    tier: answer.tier,
    tierLabel: answer.tier ? RARITY_LABEL[answer.tier] : null,
    points: answer.points,
    skipped: answer.skipped,
    timedOut: answer.timedOut,
  }));
}

export async function snapshot(player: PlayerRow, run: RunRow) {
  const ids = parseJson<string[]>(run.question_ids, []);
  const answers = parseJson<AnswerRecord[]>(run.answers, []);
  const meta = todayMeta();
  const base = {
    date: meta.date,
    dayNumber: meta.dayNumber,
    msUntilReset: meta.msUntilReset,
    runDurationMs: QUESTION_DURATION_MS,
    questionSeconds: QUESTION_SECONDS,
    status: run.status,
    score: run.score,
    correctCount: run.correct_count,
    answered: answers.length,
    results: publicResults(answers),
    collar: collarForScore(run.score),
  };
  if (run.status === "completed") {
    return { ...base, question: null, remainingMs: 0, summary: await completedSummary(player, run) };
  }
  const index = Math.min(run.current_index, Math.max(0, ids.length - 1));
  const question = ids[index] && isKnownPrompt(ids[index]) ? publicPrompt(ids[index], index) : null;
  return { ...base, question, remainingMs: runRemainingMs(run), summary: null };
}

type SubmitInput = {
  answer?: string | null;
  skip?: boolean;
  timedOut?: boolean;
};

export async function submitAnswer(player: PlayerRow, input: SubmitInput) {
  const date = ctDate();
  let run = await getRun(player.id, date);
  if (!run) return { error: "Start today's run first.", status: 400 as const };
  run = await resetLegacyRun(run);
  if (run.status === "completed") return { error: "Today's run is already complete.", status: 409 as const };

  const ids = parseJson<string[]>(run.question_ids, []);
  const answers = parseJson<AnswerRecord[]>(run.answers, []);
  const index = run.current_index;
  if (index < 0 || index > 8 || answers.length !== index) {
    return { error: "This prompt is no longer open.", status: 409 as const };
  }
  const prompt = PROMPT_BY_ID.get(ids[index]);
  if (!prompt) return { error: "Prompt missing.", status: 500 as const };

  const elapsed = questionElapsedMs(run);
  const expired = questionExpired(run);
  const clientTimedOut = input.timedOut === true && (elapsed === null || elapsed >= QUESTION_DURATION_MS - 2000);
  const timedOut = clientTimedOut || expired;

  if (timedOut) {
    const timed = await timeoutCurrentQuestion(player, run);
    const completed = timed.run.status === "completed";
    return {
      matched: false,
      retry: false,
      feedback: {
        matched: false,
        timedOut: true,
        skipped: false,
        message: completed ? "Time is up on the last prompt. The run is finished." : "Time is up. No points on that prompt.",
        points: 0,
        score: timed.run.score,
        completed,
        rarestExamples: rarestExamples(prompt.id),
        exampleGroups: exampleGroups(prompt.id),
      },
      state: await snapshot(timed.player, timed.run),
    };
  }

  if (input.skip === true) {
    return advance(player, run, ids, answers, index, {
      index,
      typed: null,
      matched: null,
      tier: null,
      points: 0,
      skipped: true,
      timedOut: false,
      explanation: null,
    }, {
      matched: false,
      skipped: true,
      message: "Skipped. No points on that prompt.",
      rarestExamples: rarestExamples(prompt.id),
        exampleGroups: exampleGroups(prompt.id),
    });
  }

  const typed = typeof input.answer === "string" ? input.answer.trim() : "";
  if (!typed) return { error: "Type an answer, or skip.", status: 400 as const };
  if (typed.length > 120) return { error: "Keep the answer under 120 characters.", status: 400 as const };

  const hit = matchAnswer(prompt, typed);
  if (!hit) {
    return {
      matched: false,
      retry: true,
      message: "Not in the kennel — try another answer or skip",
      state: await snapshot(player, run),
    };
  }

  return advance(player, run, ids, answers, index, {
    index,
    typed,
    matched: hit.term,
    tier: hit.tier,
    points: hit.points,
    skipped: false,
    timedOut: false,
    explanation: hit.explanation,
  }, {
    matched: true,
    skipped: false,
    term: hit.term,
    tier: hit.tier,
    tierLabel: RARITY_LABEL[hit.tier],
    explanation: hit.explanation,
    jurisdictionLabel: JURISDICTION_LABEL[prompt.jurisdiction],
    message: `${hit.term} · ${RARITY_LABEL[hit.tier]} · +${hit.points}`,
    rarestExamples: rarestExamples(prompt.id),
        exampleGroups: exampleGroups(prompt.id),
  });
}

async function advance(
  player: PlayerRow,
  run: RunRow,
  ids: string[],
  answers: AnswerRecord[],
  index: number,
  record: AnswerRecord,
  feedbackBase: Record<string, unknown>,
) {
  const nextAnswers = [...answers, record];
  const nextIndex = index + 1;
  const completed = nextIndex >= 9;
  const nextScore = run.score + record.points;
  const nextCorrect = run.correct_count + (record.matched ? 1 : 0);

  const updated = await sql<RunRow>(
    `update daily_runs
        set current_index = $1,
            score = $2,
            correct_count = $3,
            answers = $4,
            status = $5,
            question_started_at = null,
            completed_at = case when $6 then now() else completed_at end
      where id = $7 and current_index = $8 and status = 'in_progress'
      returning *`,
    [
      nextIndex,
      nextScore,
      nextCorrect,
      JSON.stringify(nextAnswers),
      completed ? "completed" : "in_progress",
      completed,
      run.id,
      index,
    ],
  );
  if (!updated[0]) return { error: "This prompt was already answered.", status: 409 as const };

  let playerAfter = player;
  let xpGained = 0;
  let streakAfter = player.streak;
  if (completed) {
    const fin = await finalizePlayerCompletion(player, run.play_date, nextScore);
    playerAfter = fin.playerAfter;
    xpGained = fin.xpGained;
    streakAfter = fin.streakAfter;
  }

  return {
    matched: Boolean(record.matched),
    retry: false,
    feedback: {
      ...feedbackBase,
      points: record.points,
      score: nextScore,
      completed,
      xpGained,
      streak: streakAfter,
      collar: collarForScore(nextScore),
      promptId: ids[index],
    },
    state: await snapshot(playerAfter, updated[0]),
  };
}

export async function reviewToday(player: PlayerRow) {
  const date = ctDate();
  const run = await getRun(player.id, date);
  if (!run || run.status !== "completed") {
    return { error: "Finish today's run to review answers.", status: 403 as const };
  }
  const ids = parseJson<string[]>(run.question_ids, []);
  const answers = parseJson<AnswerRecord[]>(run.answers, []);
  return {
    date,
    dayNumber: dayNumber(date),
    items: ids.map((id, index) => {
      const prompt = PROMPT_BY_ID.get(id);
      const answer = answers[index];
      return {
        index,
        prompt: prompt?.prompt ?? "Earlier prompt",
        jurisdictionLabel: prompt ? JURISDICTION_LABEL[prompt.jurisdiction] : "",
        typed: answer?.typed ?? null,
        matched: answer?.matched ?? null,
        tier: answer?.tier ?? null,
        tierLabel: answer?.tier ? RARITY_LABEL[answer.tier] : null,
        points: answer?.points ?? 0,
        skipped: answer?.skipped ?? false,
        timedOut: answer?.timedOut ?? false,
        explanation: answer?.explanation ?? null,
        rarestExamples: prompt ? rarestExamples(id) : [],
        exampleGroups: prompt ? exampleGroups(id) : { good: [], better: [], best: [] },
      };
    }),
  };
}

async function completedSummary(player: PlayerRow, run: RunRow) {
  const board = await todayLeaderboard(null);
  const rank = board.entries.findIndex((entry) => entry.playerId === player.id) + 1;
  const answers = parseJson<AnswerRecord[]>(run.answers, []);
  const scored = answers.filter((answer) => answer.matched && answer.tier);
  let rarest: AnswerRecord | null = null;
  for (const answer of scored) {
    if (!rarest) {
      rarest = answer;
      continue;
    }
    const betterTier = RARITY_RANK[answer.tier!] > RARITY_RANK[rarest.tier!];
    const sameTierMorePoints = answer.tier === rarest.tier && answer.points > rarest.points;
    if (betterTier || sameTierMorePoints) rarest = answer;
  }
  const timedOutRun = answers.some((answer) => answer.timedOut);
  const rawElapsed = run.completed_at
    ? Math.max(0, toMs(run.completed_at) - toMs(run.started_at))
    : 0;
  const elapsedMs = rawElapsed;
  const collar = collarForScore(run.score);

  return {
    score: run.score,
    correctCount: run.correct_count,
    answeredCount: answers.filter((answer) => answer.matched).length,
    rank: rank > 0 ? rank : null,
    field: board.entries.length,
    streak: player.streak,
    xp: player.xp,
    rankName: rankForXp(player.xp).name,
    collar,
    timedOutRun,
    elapsedMs,
    rarestFind: rarest
      ? {
          term: rarest.matched,
          tier: rarest.tier,
          tierLabel: rarest.tier ? RARITY_LABEL[rarest.tier] : null,
          points: rarest.points,
        }
      : null,
    results: answers.map((answer) => ({
      index: answer.index,
      matched: Boolean(answer.matched),
      tier: answer.tier,
      tierLabel: answer.tier ? RARITY_LABEL[answer.tier] : null,
      points: answer.points,
      skipped: answer.skipped,
      timedOut: answer.timedOut,
    })),
  };
}

export async function todayState(player: PlayerRow | null) {
  const meta = todayMeta();
  if (!player) return { ...meta, player: null, run: null, stats: null };
  let run = await getRun(player.id, meta.date);
  let activePlayer = player;
  if (run) {
    run = await resetLegacyRun(run);
    const checked = await autoExpireIfNeeded(player, run);
    activePlayer = checked.player;
    run = await beginQuestionClock(checked.run);
  }
  return {
    ...meta,
    player: {
      displayName: activePlayer.display_name,
      school: normalizeSchool(activePlayer.school),
      xp: activePlayer.xp,
      streak: activePlayer.streak,
      rank: rankForXp(activePlayer.xp),
    },
    run: run ? await snapshot(activePlayer, run) : null,
    stats: await playerStats(activePlayer.id),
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
  return { score: 180 + (hash % 520), correctCount: 4 + (hash % 6) };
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
      school: normalizeSchool(row.school),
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
        school: normalizeSchool(row.school),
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
    .filter((row) => !school || school === "All" || normalizeSchool(row.school) === school)
    .map((row) => ({
      playerId: row.id,
      displayName: row.display_name ?? "Player",
      school: normalizeSchool(row.school),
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


export type SchoolStanding = {
  school: string;
  players: number;
  averageScore: number;
  totalScore: number;
  place: number | null;
};

/**
 * Law School Standings: ranks LSU Law, Tulane Law, Loyola New Orleans, and Southern Law
 * by average Dig Score (today's completed runs, or career XP for the all-time board).
 * Only real players count; sample classmates are left out so the rivalry stays honest.
 */
export async function schoolStandings(board: "today" | "all") {
  const date = ctDate();
  const rows =
    board === "all"
      ? await sql<{ school: string | null; score: number }>(
          `select school, xp as score from players
            where is_sample = false and display_name is not null and school is not null
              and (xp > 0 or last_completed_date is not null)`,
        )
      : await sql<{ school: string | null; score: number }>(
          `select p.school, r.score
             from daily_runs r
             join players p on p.id = r.player_id
            where r.play_date = $1 and r.status = 'completed' and p.is_sample = false
              and p.display_name is not null and p.school is not null`,
          [date],
        );

  const totals = new Map<string, { players: number; total: number }>();
  for (const school of LAW_SCHOOLS) totals.set(school, { players: 0, total: 0 });
  for (const row of rows) {
    const school = normalizeSchool(row.school);
    if (!school || !totals.has(school)) continue;
    const bucket = totals.get(school)!;
    bucket.players += 1;
    bucket.total += Number(row.score) || 0;
  }

  const standings: SchoolStanding[] = LAW_SCHOOLS.map((school) => {
    const bucket = totals.get(school)!;
    return {
      school,
      players: bucket.players,
      totalScore: bucket.total,
      averageScore: bucket.players ? Math.round(bucket.total / bucket.players) : 0,
      place: null,
    };
  }).sort(
    (a, b) =>
      Number(b.players > 0) - Number(a.players > 0) ||
      b.averageScore - a.averageScore ||
      b.players - a.players ||
      a.school.localeCompare(b.school),
  );

  // Schools with no players stay unranked; ties share a place (1, 1, 3).
  let ranked = 0;
  for (let i = 0; i < standings.length; i += 1) {
    const standing = standings[i];
    if (standing.players === 0) break;
    ranked += 1;
    const prev = i > 0 ? standings[i - 1] : null;
    standing.place = prev && prev.place !== null && prev.averageScore === standing.averageScore ? prev.place : ranked;
  }

  const leader = standings.find((s) => s.players > 0)?.school ?? null;
  return { date, standings, leader };
}

export type { PublicPrompt };

export async function beginNextQuestion(player: PlayerRow) {
  const date = ctDate();
  let run = await getRun(player.id, date);
  if (!run) return { error: "Start today's run first.", status: 400 as const };
  run = await resetLegacyRun(run);
  if (run.status === "completed") return { run: await snapshot(player, run) };
  const checked = await autoExpireIfNeeded(player, run);
  const started = await beginQuestionClock(checked.run);
  return { run: await snapshot(checked.player, started) };
}
