"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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
  round: string;
  roundLabel: string;
  prompt: string;
  choices: string[];
  timed: boolean;
  seconds: number | null;
  basePoints: number;
};

type RunState = {
  status: string;
  score: number;
  correctCount: number;
  answered: number;
  question: PublicQuestion | null;
  remainingMs: number | null;
  results: { index: number; correct: boolean }[];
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
  } | null;
};

type TodayPayload = {
  date: string;
  dayNumber: number;
  msUntilReset: number;
  player: Player | null;
  run: RunState | null;
};

type Feedback = {
  correct: boolean;
  timedOut: boolean;
  correctIndex: number;
  citation: string;
  explanation: string;
  points: number;
  speedBonus: number;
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
  round: string;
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

function dukeLine(feedback: Feedback | null, completed: boolean): string {
  if (completed && feedback?.leveledUp) return `Rank up to ${feedback.rank}! The collar fits.`;
  if (completed) return "That's a wrap. Check the board and come back after midnight Central.";
  if (!feedback) return "You've got this. One article at a time.";
  if (feedback.correct && feedback.runStreak >= 3) return `That's a ${feedback.runStreak}-answer heater. Keep climbing.`;
  if (feedback.correct) return "Yes. Clean answer. On to the next one.";
  if (feedback.timedOut) return "Clock ran out. Shake it off. Sheppie has the cite.";
  return "Missed that one. No shame. Read Sheppie's note and come back sharper.";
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
  const [remainingMs, setRemainingMs] = useState<number | null>(null);
  const [inquiry, setInquiry] = useState({ firmName: "", email: "", phone: "", message: "" });
  const [inquiryDone, setInquiryDone] = useState(false);
  const timeoutSent = useRef<number | null>(null);

  const player = today?.player ?? null;
  const completed = run?.status === "completed" || today?.run?.status === "completed";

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
          if (payload.run.status === "completed") setView("results");
          else if (payload.run.status === "in_progress") {
            setView("play");
            setRemainingMs(payload.run.remainingMs);
          }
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

  useEffect(() => {
    if (view !== "play" || !run?.question?.timed || remainingMs === null || feedback) return;
    if (remainingMs <= 0 && timeoutSent.current !== run.question.index) {
      timeoutSent.current = run.question.index;
      void submit(null, true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remainingMs, view, run?.question?.index]);

  useEffect(() => {
    if (view !== "play" || !run?.question?.timed || run.remainingMs === null) return;
    const started = Date.now();
    const initial = run.remainingMs;
    const timer = window.setInterval(() => {
      setRemainingMs(Math.max(0, initial - (Date.now() - started)));
    }, 200);
    return () => window.clearInterval(timer);
  }, [view, run?.question?.index, run?.remainingMs, run?.question?.timed]);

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
    if (payload.run) setRun(payload.run);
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
    try {
      const next = await api<RunState>("/api/run/start", token, { method: "POST" });
      setRun(next);
      setSelected(null);
      setFeedback(null);
      setRemainingMs(next.remainingMs);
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
      setView("feedback");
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
    setRemainingMs(run.remainingMs);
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
    const rows = [results.slice(0, 3), results.slice(3, 6), results.slice(6, 9)]
      .map((row) => row.map((ok) => (ok ? "🟩" : "🟥")).join(""))
      .join("\n");
    const rank = summary?.rank ? `Rank #${summary.rank}` : "Rank —";
    return [
      `Code & Collar #${today?.dayNumber ?? 1}`,
      `${summary?.correctCount ?? 0}/9 · ${summary?.score ?? 0} pts · ${rank} · Streak ${summary?.streak ?? 0}`,
      rows,
      "Louisiana Civil Law Daily",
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

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="wrap topbar-inner">
          <div className="brand">
            <strong>Code & Collar</strong>
            <span>Louisiana Civil Law Daily</span>
          </div>
          <div className="rank-pill">{player?.rank.name ?? "1L Pup"}</div>
        </div>
      </header>

      <main className="wrap">
        {view === "home" && (
          <>
            <section className="hero-card">
              <img src="/images/sheppie-duke.jpg" alt="Sheppie, the Civil Code scholar, and Duke, the courtroom hype buddy" />
              <div className="hero-copy">
                <div className="kicker">Day {today?.dayNumber ?? "—"} · Resets midnight CT</div>
                <h1>Nine questions. One shot. Same Code for every classmate.</h1>
                <p className="lede">
                  Sheppie keeps the citations honest. Duke keeps the streak loud. Finish today&apos;s run once, then compare scores with your school.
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
                      {today?.run?.status === "in_progress" ? "Resume today's run" : "Start today's run"}
                    </button>
                  )}
                  <button className="btn btn-ghost" onClick={() => void openBoard("today")}>Live leaderboard</button>
                  <button className="btn btn-ghost" onClick={() => setProfileOpen(true)}>Edit player card</button>
                </div>
              </div>
            </section>
            <section className="panel">
              <h2>How the run works</h2>
              <p className="lede">Q1–Q3 are Civil Law vocabulary, 100 points each. Q4–Q6 are Cite the Code, 150 points each. Q7–Q9 are the Bench Round: 200 points, a 30-second clock, and a speed bonus. A streak multiplier climbs as you stay hot.</p>
            </section>
          </>
        )}

        {view === "play" && question && (
          <section className="question-card">
            <div className="round-label">
              <span>Question {question.index + 1} of 9</span>
              <span>{question.roundLabel} · {question.basePoints} pts</span>
            </div>
            <div className="progress" aria-hidden="true">
              {Array.from({ length: 9 }, (_, index) => (
                <span key={index} className={`dot ${index < question.index ? "done" : index === question.index ? "now" : ""}`} />
              ))}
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
            {question.timed && remainingMs !== null && (
              <>
                <div className="round-label" style={{ marginTop: 12 }}>
                  <span>Bench clock</span>
                  <span>{Math.ceil(remainingMs / 1000)}s</span>
                </div>
                <div className="timer" aria-label="Time remaining">
                  <span style={{ width: `${(remainingMs / 30000) * 100}%` }} />
                </div>
              </>
            )}
            <div className="stack">
              <button className="btn btn-primary" disabled={selected === null || busy} onClick={() => void submit(selected)}>
                Lock answer
              </button>
            </div>
          </section>
        )}

        {view === "feedback" && feedback && (
          <section className="feedback-card">
            <div className="kicker">{feedback.correct ? "Correct" : feedback.timedOut ? "Time" : "Not quite"} · {feedback.points} pts</div>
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
            {feedback.speedBonus > 0 && <p className="small muted">Speed bonus +{feedback.speedBonus}. Streak multiplier ×{feedback.multiplier.toFixed(1)}.</p>}
            <div className="stack">
              <button className="btn btn-primary" onClick={() => void continueAfterFeedback()}>
                {feedback.completed ? "See results" : "Next question"}
              </button>
            </div>
          </section>
        )}

        {view === "results" && summary && (
          <section className="result-card" style={{ padding: 16, marginTop: 16 }}>
            <img src="/images/sheppie-duke.jpg" alt="Sheppie and Duke" style={{ width: "100%", borderRadius: 16 }} />
            <div className="kicker" style={{ marginTop: 14 }}>Day {today?.dayNumber} complete</div>
            <h1>{summary.correctCount}/9 · {summary.score} points</h1>
            <p className="lede">
              {summary.rank ? `You are #${summary.rank} of ${summary.field} on today's board.` : "Your score is on the board."} Streak {summary.streak}. {summary.rankName}.
            </p>
            <div className="result-grid">
              {summary.results.map((ok, index) => (
                <div className="emoji-cell" key={index}>{ok ? "🟩" : "🟥"}</div>
              ))}
            </div>
            <div className="notice">Next run unlocks at midnight Central. Countdown: {countdown}</div>
            <pre className="notice" style={{ whiteSpace: "pre-wrap", fontFamily: "inherit" }}>{shareCard()}</pre>
            <div className="stack">
              <button className="btn btn-primary" onClick={() => void copyShare()}>{copied ? "Copied" : "Copy shareable score card"}</button>
              <button className="btn btn-secondary" onClick={() => void openReview()}>Review today&apos;s answers</button>
              <button className="btn btn-ghost" onClick={() => void openBoard("today")}>Live leaderboard</button>
              <button className="btn btn-ghost" onClick={() => setView("home")}>Back to the kennel</button>
            </div>
          </section>
        )}

        {view === "review" && review && (
          <section className="panel">
            <h2>Review today&apos;s answers</h2>
            {review.map((item) => (
              <article key={item.index} style={{ marginTop: 16, paddingTop: 12, borderTop: "1px solid var(--line)" }}>
                <div className="small muted">Q{item.index + 1} · {item.correct ? "Correct" : item.timedOut ? "Timed out" : "Missed"} · {item.points} pts</div>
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
        <p className="disclaimer">Educational study aid for Louisiana Civil Law. Not legal advice. Citations reflect the Civil Code and Revised Statutes as checked for this quiz.</p>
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
              Code & Collar runs a persistent bottom banner for Louisiana law firms. Sample placements show the format. A real banner includes the firm name, a short recruiting or practice line, and a call to action, seen by students on every screen of the daily run.
            </p>
            {inquiryDone ? (
              <div className="notice">Inquiry saved. The Code & Collar team can review it from the sponsor leads.</div>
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
