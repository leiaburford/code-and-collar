import { sql } from "@/lib/db";
import { collarForScore } from "@/lib/collars";
import type { PlayerRow } from "@/lib/auth";
import { normalizeSchool } from "@/lib/ranks";
import { ctDate, previousCtDate } from "@/lib/time";

export type PastScore = {
  date: string;
  score: number;
  correctCount: number;
  packRank: string;
  emoji: string;
};

export type PlayerStats = {
  streak: number;
  bestStreak: number;
  played: number;
  avgScore: number;
  bestScore: number;
  history: PastScore[];
};

function dayGap(earlier: string, later: string): number {
  return Math.round((Date.parse(`${later}T00:00:00Z`) - Date.parse(`${earlier}T00:00:00Z`)) / 86_400_000);
}

export async function playerStats(playerId: string): Promise<PlayerStats> {
  const rows = await sql<{ play_date: string; score: number; correct_count: number }>(
    `select play_date, score, correct_count from daily_runs
      where player_id = $1 and status = 'completed'
      order by play_date asc`,
    [playerId],
  );
  const dates = [...new Set(rows.map((row) => row.play_date))].sort();
  let bestStreak = 0;
  let run = 0;
  let prev: string | null = null;
  for (const date of dates) {
    run = prev && dayGap(prev, date) === 1 ? run + 1 : 1;
    bestStreak = Math.max(bestStreak, run);
    prev = date;
  }
  const today = ctDate();
  const yesterday = previousCtDate(today);
  const last = dates[dates.length - 1];
  const streak = last && (last === today || last === yesterday) ? run : 0;
  const played = dates.length;
  const total = rows.reduce((sum, row) => sum + Number(row.score || 0), 0);
  const bestScore = rows.reduce((max, row) => Math.max(max, Number(row.score || 0)), 0);
  const history: PastScore[] = [...rows].reverse().map((row) => {
    const tier = collarForScore(Number(row.score || 0));
    return {
      date: row.play_date,
      score: Number(row.score || 0),
      correctCount: Number(row.correct_count || 0),
      packRank: tier.name,
      emoji: tier.emoji,
    };
  });
  return {
    streak,
    bestStreak,
    played,
    avgScore: played ? Math.round(total / rows.length) : 0,
    bestScore,
    history,
  };
}

export async function findPlayerByName(name: string): Promise<PlayerRow | null> {
  const rows = await sql<PlayerRow & { completed: number }>(
    `select p.*, (select count(*) from daily_runs r where r.player_id = p.id and r.status = 'completed')::int as completed
       from players p
      where p.is_sample = false and p.display_name is not null and lower(p.display_name) = lower($1)
      order by completed desc, p.created_at asc
      limit 1`,
    [name],
  );
  return rows[0] ?? null;
}

export async function findPlayerById(id: string): Promise<PlayerRow | null> {
  const rows = await sql<PlayerRow>("select * from players where id = $1 and is_sample = false", [id]);
  return rows[0] ?? null;
}

export function publicIdentity(player: PlayerRow) {
  return {
    id: player.id,
    displayName: player.display_name,
    school: normalizeSchool(player.school),
  };
}
