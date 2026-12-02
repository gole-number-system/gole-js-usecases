"use client";

import { useEffect, useRef, useState } from "react";
import DemoShell from "@/components/DemoShell";
import { repoFile } from "@/lib/pages";
import s from "./Demo.module.css";
import { Gole, GoleSymbol } from "@gole-number-system/react-gole";

type Pane = "g2048" | "smriti" | "quiz" | "learn";
const TABS: [Pane, string][] = [["g2048", "Gole 2048"], ["smriti", "Smriti memory match"], ["quiz", "Symbol quiz"], ["learn", "How symbols are built"]];
const TEN = [...Array(10).keys()];
const pad2 = (n: number) => String(n).padStart(2, "0");
const shuffle = <T,>(a: T[]): T[] => a.slice().sort(() => Math.random() - 0.5);

// ---------------- 2048 ----------------
type Grid = number[][];
type Dir = "L" | "R" | "U" | "D";
const COLORS: Record<number, string> = { 2: "#eee4da", 4: "#ede0c8", 8: "#f2b179", 16: "#f59563", 32: "#f67c5f", 64: "#f65e3b", 128: "#edcf72", 256: "#edcc61", 512: "#edc850", 1024: "#edc53f", 2048: "#edc22e" };

function spawn(grid: Grid): void {
  const e = grid.flatMap((r, y) => r.map((v, x) => (v ? null : [y, x]))).filter((c): c is number[] => c !== null);
  if (!e.length) return;
  const [y, x] = e[Math.floor(Math.random() * e.length)];
  grid[y][x] = Math.random() < 0.9 ? 2 : 4;
}
function newGrid(): Grid {
  const g = [...Array(4)].map(() => Array<number>(4).fill(0));
  spawn(g); spawn(g);
  return g;
}
function slide(row: number[]): [number[], number] {
  const a = row.filter(Boolean);
  let gained = 0;
  for (let i = 0; i < a.length - 1; i++) if (a[i] === a[i + 1]) { a[i] *= 2; gained += a[i]; a.splice(i + 1, 1); }
  while (a.length < 4) a.push(0);
  return [a, gained];
}
/** New grid and points gained, or null when nothing moved. */
function move(grid: Grid, dir: Dir): [Grid, number] | null {
  const g = grid.map((r) => r.slice());
  let gained = 0;
  for (let i = 0; i < 4; i++) {
    let line = dir === "L" || dir === "R" ? g[i].slice() : g.map((r) => r[i]);
    if (dir === "R" || dir === "D") line.reverse();
    const [out, pts] = slide(line); line = out; gained += pts;
    if (dir === "R" || dir === "D") line.reverse();
    if (dir === "L" || dir === "R") g[i] = line; else line.forEach((v, y) => (g[y][i] = v));
  }
  if (JSON.stringify(g) === JSON.stringify(grid)) return null;
  spawn(g);
  return [g, gained];
}

// ---------------- Smriti ----------------
type Card = { n: number; face: "dec" | "gole"; up?: boolean; done?: boolean };
function newCards(): Card[] {
  const nums: number[] = [];
  while (nums.length < 8) { const n = Math.floor(Math.random() * 100); if (!nums.includes(n)) nums.push(n); }
  return shuffle(nums.flatMap((n): Card[] => [{ n, face: "dec" }, { n, face: "gole" }]));
}

// ---------------- Quiz ----------------
type Question = { answer: number; opts: number[] };
function newQuestion(): Question {
  const answer = Math.floor(Math.random() * 100);
  const opts = new Set([answer]);
  // Distractors share the main or the modifier, so learners must read both parts.
  while (opts.size < 4) {
    const r = Math.random() < 0.5 ? Math.floor(answer / 10) * 10 + Math.floor(Math.random() * 10) : Math.floor(Math.random() * 10) * 10 + (answer % 10);
    opts.add(r);
  }
  return { answer, opts: shuffle([...opts]) };
}

export default function Demo() {
  const [pane, setPane] = useState<Pane>("g2048");

  // Random state starts empty (null) for the static prerender and is created on the client.
  const [game, setGame] = useState<{ grid: Grid; score: number } | null>(null);
  const [cards, setCards] = useState<Card[] | null>(null);
  const [open, setOpen] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const memTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [q, setQ] = useState<Question | null>(null);
  const [qs, setQs] = useState(0);
  const [qt, setQt] = useState(0);
  const [qfb, setQfb] = useState<{ ok: boolean; answer: number } | null>(null);
  const [main, setMain] = useState(3);
  const [mod, setMod] = useState(5);

  const newGame = () => setGame({ grid: newGrid(), score: 0 });
  const memNew = () => { clearTimeout(memTimer.current); setCards(newCards()); setOpen([]); setMoves(0); };

  useEffect(() => {
    newGame(); memNew(); setQ(newQuestion());
    return () => clearTimeout(memTimer.current);
  }, []);

  const doMove = (dir: Dir) => setGame((g) => {
    if (!g) return g;
    const r = move(g.grid, dir);
    return r ? { grid: r[0], score: g.score + r[1] } : g;
  });

  useEffect(() => {
    if (pane !== "g2048") return;
    const onKey = (e: KeyboardEvent) => {
      const m = ({ ArrowLeft: "L", ArrowRight: "R", ArrowUp: "U", ArrowDown: "D" } as Record<string, Dir>)[e.key];
      if (m) { e.preventDefault(); doMove(m); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [pane]);

  const tStart = useRef<[number, number]>([0, 0]);
  const onPointerUp = (e: React.PointerEvent) => {
    const dx = e.clientX - tStart.current[0], dy = e.clientY - tStart.current[1];
    if (Math.max(Math.abs(dx), Math.abs(dy)) > 24) doMove(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "R" : "L") : dy > 0 ? "D" : "U");
  };

  const flip = (i: number) => {
    if (!cards) return;
    const c = cards[i];
    if (c.up || c.done || open.length === 2) return;
    setCards(cards.map((x, j) => (j === i ? { ...x, up: true } : x)));
    const nowOpen = [...open, i];
    setOpen(nowOpen);
    if (nowOpen.length === 2) {
      setMoves((m) => m + 1);
      const [a, b] = nowOpen;
      memTimer.current = setTimeout(() => {
        setCards((cs) => cs && cs.map((x, j) => {
          if (j !== a && j !== b) return x;
          const match = cs[a].n === cs[b].n && cs[a].face !== cs[b].face;
          return { ...x, up: false, done: x.done || match };
        }));
        setOpen([]);
      }, 800);
    }
  };

  const answer = (o: number) => {
    if (!q) return;
    const ok = o === q.answer;
    setQt((t) => t + 1);
    if (ok) setQs((v) => v + 1);
    setQfb({ ok, answer: q.answer });
    setQ(newQuestion());
  };

  const paneClass = (p: Pane, extra = "") => `card ${s.pane}${pane === p ? ` ${s.on}` : ""}${extra ? ` ${extra}` : ""}`;

  return (
    <DemoShell title="16 · Education and games" readme={repoFile("16-education-and-games/README.md")}
      subtitle="Learn the 100 symbols by playing: Gole 2048, Smriti memory match and a symbol quiz.">
      <section className="card">
        <div className={s.tabs} style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {TABS.map(([p, label]) => (
            <button key={p} className={pane === p ? s.on : undefined} onClick={() => setPane(p)}>{label}</button>
          ))}
        </div>
      </section>

      <section className={paneClass("g2048")}>
        <h2>Gole 2048 <span className="small muted">— arrow keys / swipe. Score: {game ? <Gole value={game.score} /> : null}</span></h2>
        <div className={s.board} onPointerDown={(e) => (tStart.current = [e.clientX, e.clientY])} onPointerUp={onPointerUp}>
          {(game ? game.grid.flat() : Array<number>(16).fill(0)).map((v, i) => (
            <div key={i} className={s.tile} style={{ background: v ? COLORS[v] || "#3c3a32" : "#cdc1b4", color: v > 4 ? "#fff" : "#776e65" }}>
              {v ? <Gole value={v} /> : null}
            </div>
          ))}
        </div>
        <p className="small muted">Tile values (2, 4 … 2048, 4096) are drawn in Gole: 2048 is 2 symbols <code>[20][48]</code>. <button onClick={newGame}>New game</button></p>
      </section>

      <section className={paneClass("smriti")}>
        <h2>Smriti memory match <span className="small muted">— match each decimal pair with its Gole symbol. Moves: <span>{moves}</span></span></h2>
        <div className={s.mem}>
          {(cards ?? []).map((c, i) => (
            <button key={i} className={c.done ? s.done : c.up ? undefined : s.hiddenFace} onClick={() => flip(i)}>
              {c.up || c.done ? (c.face === "dec" ? pad2(c.n) : <GoleSymbol value={c.n} />) : "?"}
            </button>
          ))}
        </div>
        <p><button onClick={memNew}>New board</button></p>
      </section>

      <section className={paneClass("quiz", s.quiz)}>
        <h2>Which number is this? <span className="small muted">Score <span>{qs}</span>/<span>{qt}</span></span></h2>
        <div className="huge" style={{ margin: "10px 0" }}>{q ? <GoleSymbol value={q.answer} /> : null}</div>
        <div>
          {q?.opts.map((o) => <button key={o} className={s.opt} onClick={() => answer(o)}>{pad2(o)}</button>)}
        </div>
        <p className="small">
          {qfb ? (qfb.ok ? <span className="saving">Correct!</span>
            : <>Not quite — it was <b>{pad2(qfb.answer)}</b>: main {Math.floor(qfb.answer / 10)}, modifier {qfb.answer % 10}.</>) : null}
        </p>
      </section>

      <section className={paneClass("learn")}>
        <h2>Main shape (tens) × modifier (units)</h2>
        <p className="small muted">Pick a main and a modifier; the symbol is main × 10 + modifier.</p>
        <p>
          Main <select value={main} onChange={(e) => setMain(+e.target.value)}>{TEN.map((d) => <option key={d} value={d}>{d}</option>)}</select>{" "}
          Modifier <select value={mod} onChange={(e) => setMod(+e.target.value)}>{TEN.map((d) => <option key={d} value={d}>{d}</option>)}</select>
        </p>
        <div style={{ display: "flex", gap: 30, alignItems: "center", flexWrap: "wrap" }}>
          <div className="huge">
            <GoleSymbol value={main * 10 + mod} />
            <div className="small muted" style={{ fontSize: 14 }}>{main}{mod} = {main * 10 + mod}</div>
          </div>
          <div>
            <div className="small muted">Same main, every modifier</div>
            <div style={{ fontSize: 30 }}>{TEN.map((u) => <span key={u}>{u ? " " : null}<GoleSymbol value={main * 10 + u} /></span>)}</div>
            <div className="small muted" style={{ marginTop: 8 }}>Same modifier, every main</div>
            <div style={{ fontSize: 30 }}>{TEN.map((t) => <span key={t}>{t ? " " : null}<GoleSymbol value={t * 10 + mod} /></span>)}</div>
          </div>
        </div>
      </section>
    </DemoShell>
  );
}
