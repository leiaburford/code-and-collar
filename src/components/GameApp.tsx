"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { COLLAR_TIERS } from "@/lib/collars";
import { SCHOOLS } from "@/lib/ranks";

type RankInfo = { name: string; minXp: number; next: { name: string; minXp: number } | null };
type Collar = { level: number; name: string; emoji: string; minScore: number };
type RarityTier = "common" | "uncommon" | "rare" | "ultra";

type Player = {
  id?: string;
  displayName: string | null;
  school: string | null;
  xp: number;
  streak: number;
  rank: RankInfo;
};

type PublicPrompt = {
  index: number;
  id: string;
  prompt: string;
  jurisdiction: "civil" | "common" | "mixed";
  jurisdictionLabel: string;
  timed: boolean;
  runSeconds: number;
};

type ResultCell = {
  index: number;
  matched: boolean;
  tier: RarityTier | null;
  tierLabel: string | null;
  points: number;
  skipped: boolean;
  timedOut: boolean;
};

type Summary = {
  score: number;
  correctCount: number;
  answeredCount: number;
  rank: number | null;
  field: number;
  streak: number;
  xp: number;
  rankName: string;
  collar: Collar;
  timedOutRun: boolean;
  elapsedMs: number;
  rarestFind: { term: string | null; tier: RarityTier | null; tierLabel: string | null; points: number } | null;
  results: ResultCell[];
};

type RunState = {
  status: string;
  score: number;
  correctCount: number;
  answered: number;
  runDurationMs: number;
  question: PublicPrompt | null;
  remainingMs: number;
  results: ResultCell[];
  collar: Collar;
  summary: Summary | null;
};

type TodayPayload = {
  date: string;
  dayNumber: number;
  msUntilReset: number;
  runDurationSeconds: number;
  player: Player | null;
  run: RunState | null;
  stats?: PlayerStats | null;
};

type PastScore = { date: string; score: number; correctCount: number; packRank: string; emoji: string };
type PlayerStats = {
  streak: number;
  bestStreak: number;
  played: number;
  avgScore: number;
  bestScore: number;
  history: PastScore[];
};

type Example = { term: string; tier: RarityTier; tierLabel: string; points: number; explanation?: string };
type ExampleGroups = { good: Example[]; better: Example[]; best: Example[] };

type Feedback = {
  matched: boolean;
  skipped?: boolean;
  timedOut?: boolean;
  term?: string;
  tier?: RarityTier;
  tierLabel?: string;
  explanation?: string;
  message?: string;
  points: number;
  score: number;
  completed: boolean;
  rarestExamples?: Example[];
  exampleGroups?: ExampleGroups;
  collar?: Collar;
};

type ReviewItem = {
  index: number;
  prompt: string;
  jurisdictionLabel: string;
  typed: string | null;
  matched: string | null;
  tierLabel: string | null;
  points: number;
  skipped: boolean;
  timedOut: boolean;
  explanation: string | null;
  rarestExamples: Example[];
  exampleGroups?: ExampleGroups;
};

type SchoolStanding = {
  school: string;
  players: number;
  averageScore: number;
  totalScore: number;
  place: number | null;
};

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

type Sponsor = {
  id: string;
  firmName: string;
  tagline: string;
  ctaLabel: string;
  emblem: string;
  sample: boolean;
};

const TOKEN_KEY = "cc_player_token";
const PROFILE_KEY = "cc_player_profile";
const HISTORY_KEY = "cc_score_history";
const TODAY_KEY_PREFIX = "cc_today_result_";

type SavedProfile = { name: string | null; school: string | null; playerId: string | null };

function readStore(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStore(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Storage can be blocked in private mode or some in-app browsers; Neon still remembers the player.
  }
}

function readJson<T>(key: string): T | null {
  const raw = readStore(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function saveProfileLocal(profile: SavedProfile) {
  writeStore(PROFILE_KEY, JSON.stringify(profile));
}

function saveTodayLocal(date: string, run: RunState, school: string | null) {
  if (run.status !== "completed" || !run.summary) return;
  writeStore(
    TODAY_KEY_PREFIX + date,
    JSON.stringify({
      date,
      school,
      score: run.summary.score,
      packRank: run.summary.collar.name,
      results: run.summary.results,
      run,
    }),
  );
}

function saveHistoryLocal(stats: PlayerStats | null | undefined) {
  if (stats) writeStore(HISTORY_KEY, JSON.stringify(stats));
}

function formatDay(date: string): string {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

function formatCountdown(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return [hours, minutes, seconds].map((n) => String(n).padStart(2, "0")).join(":");
}

function formatClock(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function formatElapsed(ms: number): string {
  const total = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

function jurisdictionClass(j: string): string {
  if (j === "civil") return "pill pill-civil";
  if (j === "common") return "pill pill-common";
  return "pill pill-mixed";
}

function tierMark(cell: ResultCell): string {
  if (!cell.matched) return "⬜";
  if (cell.tier === "ultra") return "🏆";
  if (cell.tier === "rare") return "🦴";
  if (cell.tier === "uncommon") return "🐾";
  return "🐕";
}

/** Spoiler-free share icon: 🦴 rare buried bone, 🐾 dug-up answer, ⬜ missed. */
function shareMark(cell: ResultCell): string {
  if (!cell.matched) return "⬜";
  if (cell.tier === "rare" || cell.tier === "ultra") return "🦴";
  return "🐾";
}

const SHARE_URL = "https://code-and-collar.vercel.app";

function formatShareDate(date: string | undefined): string {
  if (!date) return "";
  const [year, month, day] = date.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to the legacy copy path
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}


const GROWTH_STAGES = [
  "Puppies",
  "Tiny Puppies",
  "Curious Pups",
  "Playful Pups",
  "Growing Pups",
  "Lanky Teens",
  "Young Hounds",
  "Full-Grown Dogs",
  "Top Dogs",
  "Best in Show",
];

function MyStats({ stats }: { stats: PlayerStats | null }) {
  if (!stats) return null;
  return (
    <div className="my-stats" aria-label="My Stats">
      <div className="kicker">My Stats</div>
      <div className="stats">
        <div className="stat"><b>{stats.streak}</b><span>Streak · best {stats.bestStreak}</span></div>
        <div className="stat"><b>{stats.played}</b><span>Played</span></div>
        <div className="stat"><b>{stats.avgScore}</b><span>Avg Dig Score</span></div>
        <div className="stat"><b>{stats.bestScore}</b><span>Best Score</span></div>
      </div>
    </div>
  );
}

function PastScores({ stats, todayDate }: { stats: PlayerStats | null; todayDate?: string }) {
  if (!stats) return null;
  const past = stats.history.filter((item) => item.date !== todayDate);
  return (
    <section className="panel past-scores" aria-label="Past Scores">
      <h2>Past Scores</h2>
      {past.length === 0 ? (
        <p className="lede">Your earlier days will show up here after you play again tomorrow.</p>
      ) : (
        <div className="past-list">
          {past.map((item) => (
            <div className="past-row" key={item.date}>
              <span>{formatDay(item.date)}</span>
              <span>{item.emoji} {item.packRank}</span>
              <b>{item.score}</b>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

function GrowthCompanion({ correct, celebrate }: { correct: number; celebrate?: boolean }) {
  const stage = Math.max(0, Math.min(9, correct));
  const scale = 0.42 + stage * 0.064;
  return (
    <div className={`growth-card ${celebrate ? "growth-bounce" : ""}`} aria-label={`Sheppie and Duke growth: ${GROWTH_STAGES[stage]}`}>
      <div className="growth-frame">
        <img
          src="/images/sheppie-duke.jpg"
          alt="Sheppie and Duke"
          style={{ width: `${Math.round(scale * 100)}%` }}
        />
      </div>
      <div className="growth-copy">
        <b>{GROWTH_STAGES[stage]} ({stage}/9)</b>
        <span className="small muted">Sheppie &amp; Duke grow with every correct answer.</span>
        <div className="growth-track" aria-hidden="true">
          {GROWTH_STAGES.map((label, index) => (
            <span key={label} className={index <= stage ? "on" : ""} title={label} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ExampleDropdown({ groups }: { groups?: ExampleGroups }) {
  if (!groups) return null;
  const sections: { key: keyof ExampleGroups; label: string; hint: string }[] = [
    { key: "good", label: "Good", hint: "Textbook · 15–25 pts" },
    { key: "better", label: "Better", hint: "Sharp and Rare · 40–95 pts" },
    { key: "best", label: "Best", hint: "Best in Show · 105–125 pts" },
  ];
  if (sections.every((section) => (groups[section.key] ?? []).length === 0)) return null;
  return (
    <details className="example-dropdown">
      <summary>See Good / Better / Best examples</summary>
      {sections.map((section) => (
        <div key={section.key} className="example-group">
          <b>{section.label}</b> <span className="small muted">{section.hint}</span>
          <ul className="example-list">
            {(groups[section.key] ?? []).map((example) => (
              <li key={example.term}>
                <b>{example.term}</b> · {example.points} pts
                {example.explanation ? <div className="small">{example.explanation}</div> : null}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </details>
  );
}

function dukeLine(feedback: Feedback | null): string {
  if (!feedback) return "Type the answer you know. The rarer the find, the bigger the treat.";
  if (feedback.timedOut) return "Clock ran out. Shake it off. Sheppie saved the cites.";
  if (feedback.skipped) return "Skipped. Save your nose for the next prompt.";
  if (feedback.tier === "ultra") return "Best in Show! That is a rare find.";
  if (feedback.tier === "rare") return "Good nose. That one is a rare treat.";
  if (feedback.tier === "uncommon") return "Sharp answer. Keep sniffing for the rarer ones.";
  if (feedback.matched) return "Solid textbook answer. A rarer one would earn more.";
  return "Not in the kennel. Try another answer or skip.";
}

async function api<T>(path: string, token: string | null, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers);
  if (token) headers.set("authorization", `Bearer ${token}`);
  if (init?.body) headers.set("content-type", "application/json");
  const response = await fetch(path, { ...init, headers, cache: "no-store" });
  const data = (await response.json().catch(() => ({}))) as T & { error?: string };
  if (!response.ok) throw new Error(data.error || "Something went wrong.");
  return data;
}

export function GameApp() {
  const [token, setToken] = useState<string | null>(null);
  const [today, setToday] = useState<TodayPayload | null>(null);
  const [view, setView] = useState<"home" | "play" | "feedback" | "results" | "review" | "board">("home");
  const [run, setRun] = useState<RunState | null>(null);
  const [typed, setTyped] = useState("");
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [miss, setMiss] = useState("");
  const [shake, setShake] = useState(false);
  const [review, setReview] = useState<ReviewItem[] | null>(null);
  const [boardKind, setBoardKind] = useState<"today" | "all">("today");
  const [school, setSchool] = useState("All");
  const [board, setBoard] = useState<BoardEntry[]>([]);
  const [standings, setStandings] = useState<SchoolStanding[]>([]);
  const [leadingSchool, setLeadingSchool] = useState<string | null>(null);
  const [boardView, setBoardView] = useState<"players" | "schools">("players");
  const [sponsors, setSponsors] = useState<Sponsor[]>([]);
  const [sponsorIndex, setSponsorIndex] = useState(0);
  const [sponsorOpen, setSponsorOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [name, setName] = useState("");
  const [badge, setBadge] = useState("LSU Law");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [now, setNow] = useState(Date.now());
  const [fetchedAt, setFetchedAt] = useState(Date.now());
  const [remainingMs, setRemainingMs] = useState(25_000);
  const [clockSyncAt, setClockSyncAt] = useState(Date.now());
  const [clockBaseMs, setClockBaseMs] = useState(25_000);
  const [inquiry, setInquiry] = useState({ firmName: "", email: "", phone: "", message: "" });
  const [inquiryDone, setInquiryDone] = useState(false);
  const [stats, setStats] = useState<PlayerStats | null>(null);
  const timeoutSent = useRef(false);
  const loadedDate = useRef<string | null>(null);
  const tokenRef = useRef<string | null>(null);
  const rolloverBusy = useRef(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const player = today?.player ?? null;
  const completed = run?.status === "completed" || today?.run?.status === "completed";
  const runDurationMs = run?.runDurationMs ?? (today?.runDurationSeconds ?? 25) * 1000;

  function syncClock(nextRemainingMs: number) {
    const clamped = Math.max(0, nextRemainingMs);
    setClockBaseMs(clamped);
    setClockSyncAt(Date.now());
    setRemainingMs(clamped);
  }

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function boot() {
      try {
        const savedProfile = readJson<SavedProfile>(PROFILE_KEY);
        const savedStats = readJson<PlayerStats>(HISTORY_KEY);
        if (savedStats) setStats(savedStats);
        let saved = readStore(TOKEN_KEY);
        let session = await api<{ token: string; player: Player; stats?: PlayerStats | null }>("/api/session", saved, {
          method: "POST",
          body: JSON.stringify({}),
        });
        if (cancelled) return;
        // Fresh browser (for example the iMessage browser): restore the saved player from Neon by id, then by name.
        if (!session.player.displayName && (savedProfile?.playerId || savedProfile?.name)) {
          const query = savedProfile.playerId
            ? `playerId=${encodeURIComponent(savedProfile.playerId)}`
            : `name=${encodeURIComponent(savedProfile.name ?? "")}`;
          try {
            const restored = await api<{ found: boolean; token?: string }>(`/api/player?${query}&restore=1`, null);
            if (restored.token) {
              session = await api<{ token: string; player: Player; stats?: PlayerStats | null }>("/api/session", restored.token, {
                method: "POST",
                body: JSON.stringify({}),
              });
            }
          } catch {
            // No saved record found; continue as a new player.
          }
        }
        if (cancelled) return;
        saved = session.token;
        writeStore(TOKEN_KEY, session.token);
        setToken(session.token);
        const knownName = session.player.displayName ?? savedProfile?.name ?? null;
        setName(knownName ?? "");
        setBadge(session.player.school ?? savedProfile?.school ?? "LSU Law");
        if (session.player.displayName) {
          saveProfileLocal({ name: session.player.displayName, school: session.player.school, playerId: session.player.id ?? null });
        }
        if (!session.player.displayName) setProfileOpen(true);
        if (session.stats) {
          setStats(session.stats);
          saveHistoryLocal(session.stats);
        }
        const payload = await api<TodayPayload>("/api/today", session.token);
        if (cancelled) return;
        setToday(payload);
        setFetchedAt(Date.now());
        if (payload.stats) {
          setStats(payload.stats);
          saveHistoryLocal(payload.stats);
        }
        if (payload.run) {
          setRun(payload.run);
          syncClock(payload.run.remainingMs);
          if (payload.run.status === "completed") {
            setView("results");
            saveTodayLocal(payload.date, payload.run, payload.player?.school ?? null);
          } else if (payload.run.status === "in_progress") setView("play");
        } else {
          // No run on the server for today (Central Time): the day is fresh and playable.
          // A cached result is never allowed to lock today, so a new day always opens clean.
          setRun(null);
          setView("home");
        }
        loadedDate.current = payload.date;
        const sponsorPayload = await api<{ sponsors: Sponsor[] }>("/api/sponsors", null);
        if (!cancelled) setSponsors(sponsorPayload.sponsors);
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : "Could not load the game.");
      }
    }
    void boot();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (sponsors.length < 2) return;
    const timer = window.setInterval(() => setSponsorIndex((index) => (index + 1) % sponsors.length), 8000);
    return () => window.clearInterval(timer);
  }, [sponsors.length]);

  useEffect(() => {
    if (view !== "play" || run?.status !== "in_progress") return;
    const timer = window.setInterval(() => {
      setRemainingMs(Math.max(0, clockBaseMs - (Date.now() - clockSyncAt)));
    }, 200);
    return () => window.clearInterval(timer);
  }, [view, run?.status, clockBaseMs, clockSyncAt]);

  useEffect(() => {
    if (view !== "play" || run?.status !== "in_progress") return;
    if (remainingMs <= 0 && !timeoutSent.current && !busy) {
      timeoutSent.current = true;
      void submit({ timedOut: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remainingMs, view, run?.status, busy]);

  useEffect(() => {
    if (view === "play") inputRef.current?.focus();
  }, [view, run?.question?.index]);

  const countdown = useMemo(() => {
    if (!today) return "00:00:00";
    return formatCountdown(today.msUntilReset - (now - fetchedAt));
  }, [today, now, fetchedAt]);

  const sponsor = sponsors[sponsorIndex] ?? null;

  async function refreshToday(nextToken = token) {
    if (!nextToken) return;
    const payload = await api<TodayPayload>("/api/today", nextToken);
    const rolledOver = loadedDate.current !== null && loadedDate.current !== payload.date;
    loadedDate.current = payload.date;
    setToday(payload);
    setFetchedAt(Date.now());
    if (payload.stats) {
      setStats(payload.stats);
      saveHistoryLocal(payload.stats);
    }
    if (payload.run) {
      setRun(payload.run);
      syncClock(payload.run.remainingMs);
      if (payload.run.status === "completed") saveTodayLocal(payload.date, payload.run, payload.player?.school ?? null);
      if (rolledOver) setView(payload.run.status === "completed" ? "results" : "play");
    } else if (rolledOver) {
      // Midnight Central passed while this page stayed open or was restored from memory.
      // Yesterday's locked result goes away; today's new run is ready to start.
      setRun(null);
      setReview(null);
      setFeedback(null);
      setTyped("");
      setView("home");
    } else {
      // Same day, but the server has no run for it: never keep a stale locked result on screen.
      setRun((current) => {
        if (current?.status === "completed") {
          setView("home");
          return null;
        }
        return current;
      });
    }
  }

  // Re-check the Central Time day whenever the player comes back to the page
  // (tab switch, phone unlock, link reopened from memory) and when the countdown hits midnight.
  useEffect(() => {
    tokenRef.current = token;
  }, [token]);

  useEffect(() => {
    async function checkForNewDay() {
      const currentToken = tokenRef.current;
      if (!currentToken || !loadedDate.current || rolloverBusy.current) return;
      rolloverBusy.current = true;
      try {
        await refreshToday(currentToken);
      } catch {
        // Keep showing the current screen; the next return to the page will retry.
      } finally {
        rolloverBusy.current = false;
      }
    }
    function onVisible() {
      if (document.visibilityState === "visible") void checkForNewDay();
    }
    function onPageShow() {
      void checkForNewDay();
    }
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("pageshow", onPageShow);
    window.addEventListener("focus", onPageShow);
    return () => {
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("focus", onPageShow);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!today || !loadedDate.current) return;
    if (today.msUntilReset - (now - fetchedAt) > 0) return;
    const currentToken = tokenRef.current;
    if (!currentToken || rolloverBusy.current) return;
    rolloverBusy.current = true;
    refreshToday(currentToken)
      .catch(() => undefined)
      .finally(() => {
        rolloverBusy.current = false;
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [now, today, fetchedAt]);

  async function saveProfile() {
    if (!token) return;
    setBusy(true);
    setError("");
    try {
      const session = await api<{ token: string; player: Player; restored?: boolean; stats?: PlayerStats | null }>("/api/session", token, {
        method: "POST",
        body: JSON.stringify({ displayName: name, school: badge }),
      });
      writeStore(TOKEN_KEY, session.token);
      setToken(session.token);
      setToday((current) => (current ? { ...current, player: session.player } : current));
      saveProfileLocal({ name: session.player.displayName, school: session.player.school, playerId: session.player.id ?? null });
      if (session.stats) {
        setStats(session.stats);
        saveHistoryLocal(session.stats);
      }
      setProfileOpen(false);
      await refreshToday(session.token);
      const payload = await api<TodayPayload>("/api/today", session.token);
      if (payload.run?.status === "completed") setView("results");
      else if (payload.run?.status === "in_progress") setView("play");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save your profile.");
    } finally {
      setBusy(false);
    }
  }

  async function startRun() {
    if (!token) return;
    if (!player?.displayName) {
      setProfileOpen(true);
      return;
    }
    setBusy(true);
    setError("");
    timeoutSent.current = false;
    try {
      const next = await api<RunState>("/api/run/start", token, { method: "POST" });
      setRun(next);
      setTyped("");
      setFeedback(null);
      setMiss("");
      syncClock(next.remainingMs);
      setView(next.status === "completed" ? "results" : "play");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not start the run.");
    } finally {
      setBusy(false);
    }
  }

  async function submit(payload: { answer?: string; skip?: boolean; timedOut?: boolean }) {
    if (!token || busy) return;
    setBusy(true);
    setError("");
    try {
      const result = await api<{
        matched: boolean;
        retry?: boolean;
        message?: string;
        feedback?: Feedback;
        state: RunState;
      }>("/api/run/answer", token, {
        method: "POST",
        body: JSON.stringify(payload),
      });
      setRun(result.state);
      syncClock(result.state.remainingMs);
      if (result.retry) {
        setMiss(result.message || "Not in the kennel — try another answer or skip");
        setShake(true);
        window.setTimeout(() => setShake(false), 450);
        setView("play");
        return;
      }
      if (result.feedback) {
        setFeedback(result.feedback);
        setMiss("");
        setView("feedback");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not submit that answer.");
    } finally {
      setBusy(false);
    }
  }

  function onSubmitTyped(event: FormEvent) {
    event.preventDefault();
    if (!typed.trim()) return;
    void submit({ answer: typed.trim() });
  }

  async function continueAfterFeedback() {
    if (!run) return;
    if (run.status === "completed" || feedback?.completed) {
      await refreshToday();
      setView("results");
      setFeedback(null);
      return;
    }
    setTyped("");
    setFeedback(null);
    setMiss("");
    timeoutSent.current = false;
    if (token) {
      try {
        const next = await api<RunState>("/api/run/continue", token, { method: "POST" });
        setRun(next);
        syncClock(next.remainingMs);
        if (next.status === "completed") {
          await refreshToday();
          setView("results");
          return;
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Could not start the next prompt.");
      }
    }
    setView("play");
  }

  async function openReview() {
    if (!token) return;
    setBusy(true);
    setError("");
    try {
      const payload = await api<{ items: ReviewItem[] }>("/api/run/review", token);
      setReview(payload.items);
      setView("review");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load the review.");
    } finally {
      setBusy(false);
    }
  }

  async function openBoard(kind: "today" | "all" = boardKind, nextSchool = school) {
    setBusy(true);
    setError("");
    try {
      const payload = await api<{ entries: BoardEntry[]; schoolStandings?: SchoolStanding[]; leadingSchool?: string | null }>(
        `/api/leaderboard?board=${kind}&school=${encodeURIComponent(nextSchool)}`,
        token,
      );
      setBoard(payload.entries);
      setStandings(payload.schoolStandings ?? []);
      setLeadingSchool(payload.leadingSchool ?? null);
      setBoardKind(kind);
      setSchool(nextSchool);
      setView("board");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load the leaderboard.");
    } finally {
      setBusy(false);
    }
  }

  function shareCard(): string {
    const summary = run?.summary ?? today?.run?.summary;
    const results = summary?.results ?? [];
    const row = results.map((cell) => shareMark(cell)).join("");
    const lines = [
      `🐾 Code & Collar #${today?.dayNumber ?? 1} · ${formatShareDate(today?.date)}`,
      `🐕 Pack Rank: ${summary?.collar?.name ?? "Porch Pup"}`,
      `🦴 ${summary?.correctCount ?? 0}/9 correct · Dig Score ${summary?.score ?? 0}`,
      row,
    ];
    if (player?.school) lines.push(`🎓 ${player.school}`);
    lines.push(SHARE_URL);
    return lines.join("\n");
  }

  async function copyShare() {
    const ok = await copyText(shareCard());
    if (ok) {
      setCopied(true);
      setError("");
      window.setTimeout(() => setCopied(false), 2200);
    } else {
      setError("Could not copy automatically. Press and hold the score card to copy it.");
    }
  }

  async function shareScore() {
    const text = shareCard();
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({ title: "Code & Collar", text });
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
      }
    }
    await copyShare();
  }

  async function saveSchool(nextSchool: string) {
    if (!token) return;
    setBadge(nextSchool);
    try {
      const session = await api<{ token: string; player: Player }>("/api/session", token, {
        method: "POST",
        body: JSON.stringify({ school: nextSchool }),
      });
      setToday((current) => (current ? { ...current, player: session.player } : current));
      saveProfileLocal({ name: session.player.displayName, school: session.player.school, playerId: session.player.id ?? null });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save your law school.");
    }
  }

  async function sendInquiry() {
    setBusy(true);
    setError("");
    try {
      await api("/api/sponsors/inquiry", null, { method: "POST", body: JSON.stringify(inquiry) });
      setInquiryDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send the inquiry.");
    } finally {
      setBusy(false);
    }
  }

  const question = run?.question ?? null;
  const summary = run?.summary ?? today?.run?.summary ?? null;
  const clockClass =
    remainingMs <= 7_000 ? "run-clock urgent" : remainingMs <= 12_000 ? "run-clock warn" : "run-clock";

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="wrap topbar-inner">
          <div className="brand">
            <strong>Code &amp; Collar</strong>
            <span>Louisiana Civil Law Daily</span>
          </div>
          <div className="rank-pill">🐾 {player?.rank.name ?? "Porch Pup"}</div>
        </div>
      </header>

      <main className="wrap">
        {view === "home" && (
          <>
            <section className="hero-card">
              <img src="/images/sheppie-duke.jpg" alt="Sheppie, the Civil Code scholar, and Duke, the courtroom hype buddy" />
              <div className="hero-copy">
                <div className="kicker">Day {today?.dayNumber ?? "—"} · Resets midnight CT</div>
                {player?.displayName && (
                  <div className="welcome-back">
                    <b>Welcome back, {player.displayName}</b>
                    {player.school && <span className="school-badge">🎓 {player.school}</span>}
                    <button className="btn btn-ghost btn-small" onClick={() => setProfileOpen(true)}>Change</button>
                  </div>
                )}
                <h1>Sniff out the answer. The rarer the buried bone, the higher your Pack Rank.</h1>
                <p className="lede">
                  Nine short prompts, 25 seconds per question. Louisiana Civil Law, Common Law, and Mixed Jurisdiction.
                  Sheppie sniffs out the citations. Duke digs up the rare bones.
                </p>
                {player?.displayName && stats ? (
                  <MyStats stats={stats} />
                ) : (
                  <div className="stats">
                    <div className="stat"><b>{player?.streak ?? 0}</b><span>Day streak</span></div>
                    <div className="stat"><b>{player?.xp ?? 0}</b><span>Career XP</span></div>
                    <div className="stat"><b>{countdown}</b><span>Until reset</span></div>
                  </div>
                )}
                {player?.displayName && <div className="small muted" style={{ marginTop: 6 }}>Next puzzle in {countdown}</div>}
                <div className="stack">
                  {completed ? (
                    <button className="btn btn-primary" onClick={() => setView("results")}>See today&apos;s result</button>
                  ) : (
                    <button className="btn btn-primary" disabled={busy} onClick={() => void startRun()}>
                      {today?.run?.status === "in_progress" ? "Resume today's run" : "Start today's run"}
                    </button>
                  )}
                  <button className="btn btn-ghost" onClick={() => void openBoard("today")}>Live leaderboard</button>
                  <button className="btn btn-ghost" onClick={() => setProfileOpen(true)}>Edit player card</button>
                </div>
              </div>
            </section>
            {player?.displayName && stats && stats.played > 0 && <PastScores stats={stats} />}
            <section className="panel">
              <h2>How the run works</h2>
              <p className="lede">
                Type one legal answer for each prompt. A textbook answer earns fewer points. A rare or Best in Show answer earns more.
                Your Pack Rank, from Porch Pup to Best in Show, comes from that Dig Score. A wrong guess does not end the prompt: try again or skip while the clock runs.
              </p>
              <ol className="pack-ladder" aria-label="Pack Rank Sniff and Dig tiers">
                {COLLAR_TIERS.map((tier) => (
                  <li key={tier.name}><span>{tier.emoji}</span> {tier.name}</li>
                ))}
              </ol>
            </section>
          </>
        )}

        {view === "play" && run?.status === "in_progress" && (
          <div className={clockClass} role="timer" aria-live="polite">
            <div className="run-clock-row">
              <span>25 seconds per question · Prompt {Math.min((run.answered ?? 0) + 1, 9)} of 9</span>
              <span className="run-clock-time">⏱ {formatClock(remainingMs)}</span>
            </div>
            <div className="run-clock-bar" aria-hidden="true">
              <span style={{ width: `${Math.max(0, Math.min(100, (remainingMs / runDurationMs) * 100))}%` }} />
            </div>
          </div>
        )}

        {(view === "play" || view === "feedback") && (
          <GrowthCompanion correct={run?.correctCount ?? 0} celebrate={view === "feedback" && Boolean(feedback?.matched)} />
        )}

        {view === "play" && question && (
          <section className="question-card">
            <div className="round-label">
              <span>Prompt {question.index + 1} of 9</span>
              <span>Dig Score {run?.score ?? 0} · {run?.collar?.name ?? "Porch Pup"}</span>
            </div>
            <div className="meta-pills">
              <span className={jurisdictionClass(question.jurisdiction)}>{question.jurisdictionLabel}</span>
            </div>
            <p className="prompt">{question.prompt}</p>
            <form onSubmit={onSubmitTyped}>
              <label className="small muted" htmlFor="typed-answer">Type your answer</label>
              <input
                id="typed-answer"
                ref={inputRef}
                className={`typed-input ${shake ? "shake" : ""}`}
                value={typed}
                maxLength={120}
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                placeholder="Type a legal term"
                onChange={(event) => setTyped(event.target.value)}
              />
              {miss && <p className="kennel-miss" role="status">{miss}</p>}
              <div className="stack">
                <button className="btn btn-primary" type="submit" disabled={!typed.trim() || busy}>Submit answer</button>
                <button className="btn btn-ghost" type="button" disabled={busy} onClick={() => void submit({ skip: true })}>Skip</button>
              </div>
            </form>
          </section>
        )}

        {view === "feedback" && feedback && (
          <section className="feedback-card">
            <div className="kicker">
              {feedback.matched ? `${feedback.tierLabel} · +${feedback.points} pts` : feedback.skipped ? "Skipped · 0 pts" : "Time"}
            </div>
            {feedback.matched && <h2 style={{ marginTop: 8 }}>{feedback.term}</h2>}
            <div className="mascot-row" style={{ marginTop: 12 }}>
              <img className="sheppie-crop" src="/images/sheppie.jpg" alt="Sheppie" />
              <div>
                <h2>Sheppie&apos;s note</h2>
                <p className="lede">{feedback.explanation || feedback.message}</p>
              </div>
            </div>
            <div className="mascot-row" style={{ marginTop: 14 }}>
              <img className="duke-crop" src="/images/duke.jpg" alt="Duke" />
              <div className="duke-line">{dukeLine(feedback)}</div>
            </div>
            <ExampleDropdown groups={feedback.exampleGroups} />
            <div className="stack">
              <button className="btn btn-primary" onClick={() => void continueAfterFeedback()}>
                {feedback.completed ? "See results" : "Next prompt"}
              </button>
            </div>
          </section>
        )}

        {view === "results" && summary && (
          <section className="result-card" style={{ padding: 16, marginTop: 16 }}>
            <GrowthCompanion correct={summary.correctCount} />
            <div className="kicker" style={{ marginTop: 14 }}>
              Day {today?.dayNumber} complete {summary.timedOutRun ? "· Clock expired" : ""}
            </div>
            <h1>{summary.score} Dig Score</h1>
            <p className="lede">
              Pack Rank: {summary.collar.emoji} {summary.collar.name}. {summary.correctCount}/9 correct.
              {summary.rank ? ` #${summary.rank} of ${summary.field} on today's board.` : ""} Time {formatElapsed(summary.elapsedMs)}.
            </p>
            <div className="collar-result-banner">
              <div className="kicker">Rarest Find</div>
              {summary.rarestFind?.term ? (
                <>
                  <h2>{summary.rarestFind.term}</h2>
                  <p>{summary.rarestFind.tierLabel} · {summary.rarestFind.points} pts</p>
                </>
              ) : (
                <>
                  <h2>🐾 No rare find yet</h2>
                  <p>No matched answers this run.</p>
                </>
              )}
            </div>
            <div className="rarity-grid" aria-label="Rarity grid">
              {summary.results.map((cell) => (
                <div className="rarity-cell" key={cell.index} title={cell.tierLabel ?? "No match"}>
                  <span>{tierMark(cell)}</span>
                  <span className="small">{cell.points}</span>
                </div>
              ))}
            </div>
            <div className="notice">Next run unlocks at midnight Central. Countdown: {countdown}</div>
            <MyStats stats={stats} />
            <div className="share-card" aria-label="Shareable score card">
              <div className="kicker">Your score card</div>
              <pre className="share-card-text">{shareCard()}</pre>
              <div className="share-legend small muted">🦴 rare bone dug up · 🐾 answer dug up · ⬜ missed</div>
            </div>
            <div className="field school-pick">
              <label htmlFor="results-school">Your law school (shows on your card and the school standings)</label>
              <select id="results-school" value={player?.school ?? ""} onChange={(event) => void saveSchool(event.target.value)}>
                <option value="" disabled>Pick your law school</option>
                {SCHOOLS.map((item) => <option key={item}>{item}</option>)}
              </select>
            </div>
            <div className="stack">
              <button className="btn btn-primary btn-share" onClick={() => void shareScore()}>{copied ? "Copied!" : "Share My Score"}</button>
              <button className="btn btn-secondary" onClick={() => void copyShare()}>{copied ? "Copied!" : "Copy Score Card"}</button>
              <button className="btn btn-secondary" onClick={() => void openReview()}>Review today&apos;s answers</button>
              <button className="btn btn-ghost" onClick={() => void openBoard("today")}>Live leaderboard</button>
              <button className="btn btn-ghost" onClick={() => setView("home")}>Back to the kennel</button>
            </div>
            <PastScores stats={stats} todayDate={today?.date} />
          </section>
        )}

        {view === "review" && review && (
          <section className="panel">
            <h2>Review today&apos;s answers</h2>
            {review.map((item) => (
              <article key={item.index} style={{ marginTop: 16, paddingTop: 12, borderTop: "1px solid var(--line)" }}>
                <div className="small muted">Prompt {item.index + 1} · {item.jurisdictionLabel} · {item.points} pts{item.tierLabel ? ` · ${item.tierLabel}` : ""}</div>
                <p className="prompt" style={{ fontSize: "1rem" }}>{item.prompt}</p>
                <p className="small">Your answer: {item.typed ?? (item.skipped ? "Skipped" : item.timedOut ? "Time ran out" : "No answer")}</p>
                <p className="small">Matched: {item.matched ?? "—"}</p>
                {item.explanation && <p className="lede">{item.explanation}</p>}
                <ExampleDropdown groups={item.exampleGroups} />
              </article>
            ))}
            <div className="stack">
              <button className="btn btn-ghost" onClick={() => setView("results")}>Back to results</button>
            </div>
          </section>
        )}

        {view === "board" && (
          <section className="panel">
            <h2>{boardKind === "today" ? "Today's leaderboard" : "All-time XP"}</h2>
            <p className="lede">Sample classmates keep the board lively. Your Dig Score ranks with everyone who finished.</p>
            <div className="board-toggle" role="tablist" aria-label="Leaderboard view">
              <button role="tab" aria-selected={boardView === "players"} className={`btn ${boardView === "players" ? "btn-primary" : "btn-ghost"}`} onClick={() => setBoardView("players")}>Individual Leaderboard</button>
              <button role="tab" aria-selected={boardView === "schools"} className={`btn ${boardView === "schools" ? "btn-primary" : "btn-ghost"}`} onClick={() => setBoardView("schools")}>Law School Standings</button>
            </div>
            <div className="stack">
              <button className="btn btn-ghost" onClick={() => void openBoard("today", school)}>Today</button>
              <button className="btn btn-ghost" onClick={() => void openBoard("all", school)}>All-time XP</button>
            </div>
            {boardView === "schools" ? (
              <div className="standings">
                <div className={`standings-leader ${leadingSchool ? "" : "empty"}`}>
                  {leadingSchool
                    ? <>🏆 <b>{leadingSchool}</b> is winning {boardKind === "today" ? "today" : "all-time"}!</>
                    : <>🐾 No law school scores {boardKind === "today" ? "yet today" : "yet"}. Finish today&apos;s dig and pick your school to put it on the board.</>}
                </div>
                {standings.map((standing) => (
                  <div className={`standing-row ${standing.school === leadingSchool ? "leader" : ""} ${standing.school === player?.school ? "you" : ""}`} key={standing.school}>
                    <b className="standing-place">{standing.place ?? "—"}</b>
                    <div>
                      <b>{standing.school}{standing.school === player?.school ? " · your school" : ""}</b>
                      <div className="small muted">{standing.players} {standing.players === 1 ? "player" : "players"}</div>
                    </div>
                    <div className="standing-score">
                      <b>{standing.players ? standing.averageScore : "—"}</b>
                      <div className="small muted">avg {boardKind === "today" ? "Dig Score" : "XP"}</div>
                    </div>
                  </div>
                ))}
                <p className="small muted">Ranked by average score of real players. Sample classmates are not counted.</p>
              </div>
            ) : (
            <>
            <div className="field">
              <label htmlFor="school-filter">School</label>
              <select id="school-filter" value={school} onChange={(event) => void openBoard(boardKind, event.target.value)}>
                <option>All</option>
                {SCHOOLS.map((item) => <option key={item}>{item}</option>)}
              </select>
            </div>
            <div style={{ marginTop: 8 }}>
              {board.map((entry, index) => (
                <div className={`board-row ${entry.you ? "you" : ""}`} key={entry.playerId}>
                  <b>{index + 1}</b>
                  <div>
                    <b>{entry.displayName}{entry.you ? " · you" : ""}</b>
                    <div className="small muted">{entry.school ?? "No badge"} · {entry.rankName}{entry.sample ? " · sample" : ""}</div>
                  </div>
                  <b>{boardKind === "today" ? entry.score : entry.xp}</b>
                </div>
              ))}
            </div>
            </>
            )}
            <div className="stack">
              <button className="btn btn-ghost" onClick={() => setView(completed ? "results" : "home")}>Back</button>
            </div>
          </section>
        )}

        {error && <p className="error">{error}</p>}
        <p className="disclaimer">
          Educational study aid for Louisiana Civil Law and Common Law. Not legal advice.
        </p>
      </main>

      <aside className="sponsor-bar" aria-label="Law firm sponsor banner">
        <div className="sponsor-inner">
          <div className="emblem">{sponsor?.emblem ?? "CC"}</div>
          <div className="sponsor-copy">
            <span className="sponsored-tag">{sponsor?.sample ? "Sponsored · sample" : "Sponsored"}</span>
            <strong>{sponsor?.firmName ?? "Your Firm Here"}</strong>
            <span>{sponsor?.tagline ?? "Reach Louisiana law students daily."}</span>
          </div>
          <div className="sponsor-actions">
            <button className="sponsor-cta" onClick={() => { setSponsorOpen(true); setInquiryDone(false); }}>
              {sponsor?.ctaLabel ?? "Sponsor a Banner"}
            </button>
            <button className="sponsor-link" onClick={() => { setSponsorOpen(true); setInquiryDone(false); }}>Sponsor a Banner</button>
          </div>
        </div>
      </aside>

      {profileOpen && (
        <div className="modal-backdrop">
          <div className="modal" role="dialog" aria-labelledby="profile-title">
            <h2 id="profile-title">Player card</h2>
            <p className="lede">No password. Pick a name classmates will recognize on the board. Played before on another phone or browser? Enter the same name to bring back your streak and scores.</p>
            <div className="field">
              <label htmlFor="display-name">Display name</label>
              <input id="display-name" value={name} maxLength={24} onChange={(event) => setName(event.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="school-badge">Law school badge</label>
              <select id="school-badge" value={badge} onChange={(event) => setBadge(event.target.value)}>
                {SCHOOLS.map((item) => <option key={item}>{item}</option>)}
              </select>
            </div>
            <div className="stack">
              <button className="btn btn-primary" disabled={busy} onClick={() => void saveProfile()}>Save and play</button>
              {player?.displayName && <button className="btn btn-ghost" onClick={() => setProfileOpen(false)}>Close</button>}
            </div>
          </div>
        </div>
      )}

      {sponsorOpen && (
        <div className="modal-backdrop">
          <div className="modal" role="dialog" aria-labelledby="sponsor-title">
            <h2 id="sponsor-title">Sponsor a Banner</h2>
            <p className="lede">
              Code &amp; Collar runs a persistent bottom banner for Louisiana law firms. Sample placements show the format.
            </p>
            {inquiryDone ? (
              <div className="notice">Inquiry saved. The Code &amp; Collar team can review it from the sponsor leads.</div>
            ) : (
              <>
                <div className="field">
                  <label htmlFor="firm-name">Firm name</label>
                  <input id="firm-name" value={inquiry.firmName} onChange={(event) => setInquiry({ ...inquiry, firmName: event.target.value })} />
                </div>
                <div className="field">
                  <label htmlFor="firm-email">Contact email</label>
                  <input id="firm-email" type="email" value={inquiry.email} onChange={(event) => setInquiry({ ...inquiry, email: event.target.value })} />
                </div>
                <div className="field">
                  <label htmlFor="firm-phone">Phone</label>
                  <input id="firm-phone" value={inquiry.phone} onChange={(event) => setInquiry({ ...inquiry, phone: event.target.value })} />
                </div>
                <div className="field">
                  <label htmlFor="firm-message">Message</label>
                  <textarea id="firm-message" rows={3} value={inquiry.message} onChange={(event) => setInquiry({ ...inquiry, message: event.target.value })} />
                </div>
                <div className="stack">
                  <button className="btn btn-primary" disabled={busy} onClick={() => void sendInquiry()}>Send inquiry</button>
                </div>
              </>
            )}
            <div className="stack">
              <button className="btn btn-ghost" onClick={() => setSponsorOpen(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
