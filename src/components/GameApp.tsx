"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { DEPTH_TIERS, type DepthLevel, type Jurisdiction } from "@/lib/depths";
import { SCHOOLS } from "@/lib/ranks";

type RankInfo = { name: string; minXp: number; next: { name: string; minXp: number } | null };

type Player = {
  displayName: string | null;
  school: string | null;
  xp: number;
  streak: number;
  rank: RankInfo;
};

type PublicQuestion = {
  index: number;
  id: string;
  depth: DepthLevel;
  depthName: string;
  depthSubtitle: string;
  depthMeters: string;
  depthEmoji: string;
  rarityLabel: string;
  rarityPercent: number;
  jurisdiction: Jurisdiction;
  jurisdictionLabel: string;
  category: string;
  prompt: string;
  choices: string[];
  timed: boolean;
  runSeconds: number;
  basePoints: number;
};

type MaxDepthInfo = {
  level: DepthLevel;
  name: string;
  subtitle: string;
  meters: string;
  rarityLabel: string;
  rarityPercent: number;
  emoji: string;
};

type RunState = {
  status: string;
  score: number;
  correctCount: number;
  answered: number;
  runDurationMs: number;
  question: PublicQuestion | null;
  remainingMs: number;
  results: { index: number; correct: boolean; timedOut?: boolean }[];
  summary: {
    score: number;
    correctCount: number;
    bestRunStreak: number;
    rank: number | null;
    field: number;
    streak: number;
    xp: number;
    rankName: string;
    results: boolean[];
    timedOutRun: boolean;
    elapsedMs: number;
    timeRemainingMs: number;
    timeBonus: number;
    maxDepth: MaxDepthInfo | null;
  } | null;
};

type TodayPayload = {
  date: string;
  dayNumber: number;
  msUntilReset: number;
  runDurationSeconds: number;
  player: Player | null;
  run: RunState | null;
};

type Feedback = {
  correct: boolean;
  timedOut: boolean;
  runTimedOut: boolean;
  correctIndex: number;
  citation: string;
  explanation: string;
  depth: DepthLevel;
  depthName: string;
  depthEmoji: string;
  jurisdictionLabel: string;
  points: number;
  timeBonus: number;
  multiplier: number;
  runStreak: number;
  score: number;
  completed: boolean;
  xpGained: number;
  streak: number;
  rank: string;
  leveledUp: boolean;
};

type ReviewItem = {
  index: number;
  depth: DepthLevel;
  depthName: string;
  depthMeters: string;
  depthEmoji: string;
  rarityLabel: string;
  rarityPercent: number;
  jurisdiction: Jurisdiction;
  jurisdictionLabel: string;
  category: string;
  prompt: string;
  choices: string[];
  selectedIndex: number | null;
  correctIndex: number;
  correct: boolean;
  timedOut: boolean;
  points: number;
  citation: string;
  explanation: string;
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

function formatCountdown(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return [hours, minutes, seconds].map((n) => String(n).padStart(2, "0")).join(":");
}

function formatRunClock(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function formatElapsed(ms: number): string {
  const total = Math.max(0, Math.round(ms / 1000));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function jurisdictionClass(j: Jurisdiction): string {
  if (j === "civil") return "pill pill-civil";
  if (j === "common") return "pill pill-common";
  return "pill pill-mixed";
}

function dukeLine(feedback: Feedback | null, completed: boolean): string {
  if (completed && feedback?.runTimedOut) return "Clock hit zero! Solid dive — check your max depth on the board.";
  if (completed && feedback?.leveledUp) return `Rank up to ${feedback.rank}! The collar fits.`;
  if (completed) return "That's a wrap. Check your depth and compare with your school.";
  if (!feedback) return "You've got this. Let's see how deep you can go.";
  if (feedback.correct && feedback.depth >= 8) return "Abyssal knowledge! Hardly anyone knows that one.";
  if (feedback.correct && feedback.runStreak >= 3) return `That's a ${feedback.runStreak}-answer heater. Keep diving.`;
  if (feedback.correct) return "Clean hit. Going deeper on the next one.";
  if (feedback.timedOut) return "Clock ran out. Shake it off — Sheppie has the cite.";
  return "Tough depth. Read Sheppie's note and keep descending.";
}

async function api<T>(path: string, token: string | null, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers);
  if (token) headers.set("authorization", `Bearer ${token}`);
  if (init?.body) headers.set("content-type", "application/json");
  const response = await fetch(path, { ...init, headers });
  const data = (await response.json().catch(() => ({}))) as T & { error?: string };
  if (!response.ok) throw new Error(data.error || "Something went wrong.");
  return data;
}

export function GameApp() {
  const [token, setToken] = useState<string | null>(null);
  const [today, setToday] = useState<TodayPayload | null>(null);
  const [view, setView] = useState<"home" | "play" | "feedback" | "results" | "review" | "board">("home");
  const [run, setRun] = useState<RunState | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [review, setReview] = useState<ReviewItem[] | null>(null);
  const [boardKind, setBoardKind] = useState<"today" | "all">("today");
  const [school, setSchool] = useState("All");
  const [board, setBoard] = useState<BoardEntry[]>([]);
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
  const [remainingMs, setRemainingMs] = useState<number>(180_000);
  const [clockSyncAt, setClockSyncAt] = useState<number>(Date.now());
  const [clockBaseMs, setClockBaseMs] = useState<number>(180_000);
  const [inquiry, setInquiry] = useState({ firmName: "", email: "", phone: "", message: "" });
  const [inquiryDone, setInquiryDone] = useState(false);
  const timeoutSent = useRef(false);

  const player = today?.player ?? null;
  const completed = run?.status === "completed" || today?.run?.status === "completed";
  const runDurationMs = run?.runDurationMs ?? (today?.runDurationSeconds ?? 180) * 1000;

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
        const saved = localStorage.getItem(TOKEN_KEY);
        const session = await api<{ token: string; player: Player }>("/api/session", saved, {
          method: "POST",
          body: JSON.stringify({}),
        });
        if (cancelled) return;
        localStorage.setItem(TOKEN_KEY, session.token);
        setToken(session.token);
        setName(session.player.displayName ?? "");
        setBadge(session.player.school ?? "LSU Law");
        if (!session.player.displayName) setProfileOpen(true);
        const payload = await api<TodayPayload>("/api/today", session.token);
        if (cancelled) return;
        setToday(payload);
        setFetchedAt(Date.now());
        if (payload.run) {
          setRun(payload.run);
          syncClock(payload.run.remainingMs);
          if (payload.run.status === "completed") setView("results");
          else if (payload.run.status === "in_progress") setView("play");
        }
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

  // Continuous full-run countdown across Q1–Q9 (active in play and feedback while in_progress)
  useEffect(() => {
    if ((view !== "play" && view !== "feedback") || run?.status !== "in_progress") return;
    const timer = window.setInterval(() => {
      setRemainingMs(Math.max(0, clockBaseMs - (Date.now() - clockSyncAt)));
    }, 200);
    return () => window.clearInterval(timer);
  }, [view, run?.status, clockBaseMs, clockSyncAt]);

  // Auto-conclude cleanly when the unified run clock reaches 0
  useEffect(() => {
    if ((view !== "play" && view !== "feedback") || run?.status !== "in_progress") return;
    if (remainingMs <= 0 && !timeoutSent.current && !busy) {
      timeoutSent.current = true;
      void submit(null, true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remainingMs, view, run?.status, busy]);

  const countdown = useMemo(() => {
    if (!today) return "00:00:00";
    return formatCountdown(today.msUntilReset - (now - fetchedAt));
  }, [today, now, fetchedAt]);

  const sponsor = sponsors[sponsorIndex] ?? null;

  async function refreshToday(nextToken = token) {
    if (!nextToken) return;
    const payload = await api<TodayPayload>("/api/today", nextToken);
    setToday(payload);
    setFetchedAt(Date.now());
    if (payload.run) {
      setRun(payload.run);
      syncClock(payload.run.remainingMs);
    }
  }

  async function saveProfile() {
    if (!token) return;
    setBusy(true);
    setError("");
    try {
      const session = await api<{ token: string; player: Player }>("/api/session", token, {
        method: "POST",
        body: JSON.stringify({ displayName: name, school: badge }),
      });
      setToday((current) => (current ? { ...current, player: session.player } : current));
      setProfileOpen(false);
      await refreshToday(session.token);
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
      setSelected(null);
      setFeedback(null);
      syncClock(next.remainingMs);
      setView(next.status === "completed" ? "results" : "play");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not start the run.");
    } finally {
      setBusy(false);
    }
  }

  async function submit(choice: number | null, timedOut = false) {
    if (!token || busy) return;
    setBusy(true);
    setError("");
    try {
      const result = await api<{ feedback: Feedback; state: RunState }>("/api/run/answer", token, {
        method: "POST",
        body: JSON.stringify({ choice, timedOut }),
      });
      setFeedback(result.feedback);
      setRun(result.state);
      syncClock(result.state.remainingMs);
      if (result.feedback.runTimedOut) {
        await refreshToday();
        setView("results");
      } else {
        setView("feedback");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not submit that answer.");
    } finally {
      setBusy(false);
    }
  }

  async function continueAfterFeedback() {
    if (!run) return;
    if (run.status === "completed" || feedback?.completed) {
      await refreshToday();
      setView("results");
      setFeedback(null);
      return;
    }
    setSelected(null);
    setFeedback(null);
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
      const payload = await api<{ entries: BoardEntry[] }>(
        `/api/leaderboard?board=${kind}&school=${encodeURIComponent(nextSchool)}`,
        token,
      );
      setBoard(payload.entries);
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
    const rows = [0, 3, 6]
      .map((start) =>
        [0, 1, 2]
          .map((offset) => {
            const idx = start + offset;
            const tier = DEPTH_TIERS[idx];
            const ok = results[idx] === true;
            return `${tier.emoji}${ok ? "🟩" : "🟥"}`;
          })
          .join(" "),
      )
      .join("\n");
    const rank = summary?.rank ? `Rank #${summary.rank}` : "Rank —";
    const timeStr = summary
      ? `${formatElapsed(summary.elapsedMs)}${summary.timedOutRun ? " (Time)" : ""}`
      : "—";
    const depthLine = summary?.maxDepth
      ? `Max Depth: ${summary.maxDepth.emoji} Depth ${summary.maxDepth.level} — ${summary.maxDepth.name} (${summary.maxDepth.meters} · Top ${summary.maxDepth.rarityPercent}%)`
      : "Max Depth: Shoreline (0m)";
    return [
      `Code & Collar #${today?.dayNumber ?? 1}`,
      `${summary?.correctCount ?? 0}/9 · ${summary?.score ?? 0} pts · ⏱ ${timeStr} · ${rank} · Streak ${summary?.streak ?? 0}`,
      depthLine,
      rows,
      "Mixed Jurisdiction Daily · Civil + Common Law",
    ].join("\n");
  }

  async function copyShare() {
    try {
      await navigator.clipboard.writeText(shareCard());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setError("Could not copy the score card. Select and copy it manually.");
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
    remainingMs <= 20_000 ? "run-clock urgent" : remainingMs <= 45_000 ? "run-clock warn" : "run-clock";
  const currentTier = question ? DEPTH_TIERS[question.depth - 1] : null;

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="wrap topbar-inner">
          <div className="brand">
            <strong>Code &amp; Collar</strong>
            <span>Mixed Jurisdiction Daily · Civil + Common Law</span>
          </div>
          <div className="rank-pill">{player?.rank.name ?? "1L Pup"}</div>
        </div>
      </header>

      <main className="wrap">
        {view === "home" && (
          <>
            <section className="hero-card">
              <img
                src="/images/sheppie-duke.jpg"
                alt="Sheppie, the legal scholar, and Duke, the courtroom hype buddy"
              />
              <div className="hero-copy">
                <div className="kicker">Day {today?.dayNumber ?? "—"} · Resets midnight CT</div>
                <h1>Nine depths. One 3:00 clock. How niche can you go?</h1>
                <p className="lede">
                  Dive from 1L basics at the Surface down to arcane mixed-jurisdiction law in The Abyss.
                  Louisiana Civil Law + Common Law, crisp rapid-fire prompts, with Sheppie on cites and Duke on hype.
                </p>
                <div className="stats">
                  <div className="stat"><b>{player?.streak ?? 0}</b><span>Day streak</span></div>
                  <div className="stat"><b>{player?.xp ?? 0}</b><span>Career XP</span></div>
                  <div className="stat"><b>{countdown}</b><span>Until reset</span></div>
                </div>
                <div className="stack">
                  {completed ? (
                    <button className="btn btn-primary" onClick={() => setView("results")}>See today&apos;s result</button>
                  ) : (
                    <button className="btn btn-primary" disabled={busy} onClick={() => void startRun()}>
                      {today?.run?.status === "in_progress" ? "Resume today's dive" : "Start today's dive"}
                    </button>
                  )}
                  <button className="btn btn-ghost" onClick={() => void openBoard("today")}>Live leaderboard</button>
                  <button className="btn btn-ghost" onClick={() => setProfileOpen(true)}>Edit player card</button>
                </div>
              </div>
            </section>
            <section className="panel">
              <h2>How the dive works</h2>
              <p className="lede">
                Every daily run is 9 crisp questions on one continuous 3:00 clock—no long hypotheticals.
                Each question descends deeper into the ocean, from Depth 1 Surface (1L Basics · 100 pts)
                down to Depth 9 The Abyss (Ultra-Niche Arcane Law · 300 pts), mixing Louisiana Civil Law,
                Common Law, and Mixed Jurisdiction contrasts. Finish fast with a hot streak for a time bonus.
              </p>
            </section>
          </>
        )}

        {(view === "play" || view === "feedback") && run?.status === "in_progress" && (
          <div className={clockClass} role="timer" aria-live="polite">
            <div className="run-clock-row">
              <span>Run Clock · Q{Math.min((run.answered ?? 0) + (view === "play" ? 1 : 0), 9)} of 9</span>
              <span className="run-clock-time">⏱ {formatRunClock(remainingMs)}</span>
            </div>
            <div className="run-clock-bar" aria-hidden="true">
              <span style={{ width: `${Math.max(0, Math.min(100, (remainingMs / runDurationMs) * 100))}%` }} />
            </div>
          </div>
        )}

        {view === "play" && question && currentTier && (
          <section className="question-card">
            <div
              className="depth-meter"
              style={{ ["--depth-bg" as string]: currentTier.color }}
            >
              <div className="depth-meter-top">
                <div className="depth-title">
                  <span>{question.depthEmoji}</span>
                  <span>Depth {question.depth} · {question.depthName}</span>
                  <span className="depth-meters-tag">({question.depthMeters})</span>
                </div>
                <span className="rarity-pill">
                  {question.rarityLabel} · Top {question.rarityPercent}%
                </span>
              </div>
              <div className="depth-ladder" aria-label={`Depth ${question.depth} of 9`}>
                {DEPTH_TIERS.map((tier, idx) => {
                  const past = run?.results.find((r) => r.index === idx);
                  const cls =
                    idx === question.index
                      ? "depth-step now"
                      : past
                        ? past.correct
                          ? "depth-step ok"
                          : "depth-step miss"
                        : "depth-step";
                  return <span key={tier.level} className={cls} title={`Depth ${tier.level}: ${tier.name}`} />;
                })}
              </div>
            </div>

            <div className="meta-pills">
              <span className={jurisdictionClass(question.jurisdiction)}>{question.jurisdictionLabel}</span>
              <span className="pill pill-cat">{question.category}</span>
              <span className="pill pill-cat">{question.basePoints} pts</span>
            </div>

            <p className="prompt">{question.prompt}</p>
            <div className="choices">
              {question.choices.map((choice, index) => (
                <button
                  key={choice}
                  className={`choice ${selected === index ? "selected" : ""}`}
                  onClick={() => setSelected(index)}
                >
                  {choice}
                </button>
              ))}
            </div>
            <div className="stack">
              <button className="btn btn-primary" disabled={selected === null || busy} onClick={() => void submit(selected)}>
                Lock answer
              </button>
            </div>
          </section>
        )}

        {view === "feedback" && feedback && (
          <section className="feedback-card">
            <div className="kicker">
              {feedback.depthEmoji} Depth {feedback.depth} ({feedback.depthName}) · {feedback.jurisdictionLabel} ·{" "}
              {feedback.correct ? "Correct" : feedback.timedOut ? "Time" : "Not quite"} · +{feedback.points} pts
            </div>
            <div className="mascot-row" style={{ marginTop: 12 }}>
              <img className="sheppie-crop" src="/images/sheppie.jpg" alt="Sheppie" />
              <div>
                <h2>Sheppie&apos;s note</h2>
                <p className="lede">{feedback.explanation}</p>
                <span className="cite">{feedback.citation}</span>
              </div>
            </div>
            <div className="mascot-row" style={{ marginTop: 14 }}>
              <img className="duke-crop" src="/images/duke.jpg" alt="Duke" />
              <div className="duke-line">{dukeLine(feedback, feedback.completed)}</div>
            </div>
            {(feedback.multiplier > 1 || feedback.timeBonus > 0) && (
              <p className="small muted" style={{ marginTop: 10 }}>
                {feedback.multiplier > 1 ? `Streak multiplier ×${feedback.multiplier.toFixed(1)}. ` : ""}
                {feedback.timeBonus > 0 ? `Run time bonus +${feedback.timeBonus} pts!` : ""}
              </p>
            )}
            <div className="stack">
              <button className="btn btn-primary" onClick={() => void continueAfterFeedback()}>
                {feedback.completed ? "See results" : "Dive deeper →"}
              </button>
            </div>
          </section>
        )}

        {view === "results" && summary && (
          <section className="result-card" style={{ padding: 16, marginTop: 16 }}>
            <img src="/images/sheppie-duke.jpg" alt="Sheppie and Duke" style={{ width: "100%", borderRadius: 16 }} />
            <div className="kicker" style={{ marginTop: 14 }}>
              Day {today?.dayNumber} complete {summary.timedOutRun ? "· Clock expired" : ""}
            </div>
            <h1>{summary.correctCount}/9 · {summary.score} points</h1>
            <p className="lede">
              {summary.rank ? `#${summary.rank} of ${summary.field} on today's board. ` : "Your score is on the board. "}
              Time: {formatElapsed(summary.elapsedMs)}
              {summary.timeBonus > 0 ? ` (+${summary.timeBonus} time bonus)` : ""} · Streak {summary.streak} · {summary.rankName}.
            </p>

            <div className="depth-result-banner">
              <div className="kicker">Max Depth Reached</div>
              {summary.maxDepth ? (
                <>
                  <h2>
                    {summary.maxDepth.emoji} Depth {summary.maxDepth.level} — {summary.maxDepth.name} ({summary.maxDepth.meters})
                  </h2>
                  <p>
                    {summary.maxDepth.subtitle} · {summary.maxDepth.rarityLabel} (Top {summary.maxDepth.rarityPercent}%)
                  </p>
                </>
              ) : (
                <>
                  <h2>🏖️ Shoreline (0m)</h2>
                  <p>No depths cleared today — review Sheppie&apos;s notes and dive back in tomorrow.</p>
                </>
              )}
            </div>

            <div className="result-grid-9">
              {DEPTH_TIERS.map((tier, index) => {
                const ok = summary.results[index] === true;
                return (
                  <div className={`depth-cell ${ok ? "ok" : "miss"}`} key={tier.level}>
                    <span>{tier.emoji} D{tier.level}</span>
                    <span>{ok ? "🟩" : "🟥"}</span>
                  </div>
                );
              })}
            </div>

            <div className="notice">Next dive unlocks at midnight Central. Countdown: {countdown}</div>
            <pre className="notice" style={{ whiteSpace: "pre-wrap", fontFamily: "inherit" }}>{shareCard()}</pre>
            <div className="stack">
              <button className="btn btn-primary" onClick={() => void copyShare()}>{copied ? "Copied!" : "Copy shareable score card"}</button>
              <button className="btn btn-secondary" onClick={() => void openReview()}>Review today&apos;s answers</button>
              <button className="btn btn-ghost" onClick={() => void openBoard("today")}>Live leaderboard</button>
              <button className="btn btn-ghost" onClick={() => setView("home")}>Back to the kennel</button>
            </div>
          </section>
        )}

        {view === "review" && review && (
          <section className="panel">
            <h2>Review today&apos;s dive</h2>
            {review.map((item) => (
              <article key={item.index} style={{ marginTop: 16, paddingTop: 12, borderTop: "1px solid var(--line)" }}>
                <div className="meta-pills" style={{ marginTop: 0 }}>
                  <span className="pill pill-cat">{item.depthEmoji} D{item.depth} · {item.depthName}</span>
                  <span className={jurisdictionClass(item.jurisdiction)}>{item.jurisdictionLabel}</span>
                  <span className="pill pill-cat">
                    {item.correct ? "Correct" : item.timedOut ? "Timed out" : "Missed"} · {item.points} pts
                  </span>
                </div>
                <p className="prompt" style={{ fontSize: "1rem" }}>{item.prompt}</p>
                <p className="small">Your answer: {item.selectedIndex === null ? "No answer" : item.choices[item.selectedIndex]}</p>
                <p className="small">Correct: {item.choices[item.correctIndex]}</p>
                <p className="lede">{item.explanation}</p>
                <span className="cite">{item.citation}</span>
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
            <p className="lede">Sample classmates keep the board lively on day one. Your real score ranks with everyone who finished.</p>
            <div className="stack">
              <button className="btn btn-ghost" onClick={() => void openBoard("today", school)}>Today</button>
              <button className="btn btn-ghost" onClick={() => void openBoard("all", school)}>All-time XP</button>
            </div>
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
            <div className="stack">
              <button className="btn btn-ghost" onClick={() => setView(completed ? "results" : "home")}>Back</button>
            </div>
          </section>
        )}

        {error && <p className="error">{error}</p>}
        <p className="disclaimer">
          Educational study aid for Louisiana Civil Law and Common Law. Not legal advice. Citations reflect the Louisiana Civil Code, Revised Statutes, and standard common-law authorities as checked for this quiz.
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
            <p className="lede">No password. Pick a name classmates will recognize on the board.</p>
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
              Code &amp; Collar runs a persistent bottom banner for Louisiana law firms. Sample placements show the format. A real banner includes the firm name, a short recruiting or practice line, and a call to action, seen by students on every screen of the daily run.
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
