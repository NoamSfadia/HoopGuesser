import { useState, useEffect, useRef } from "react";

const API = "http://localhost:4000";

// ─── Types ────────────────────────────────────────────────────────────────────
type HintResult = "correct" | "higher" | "lower" | "wrong" | "pending";

interface CategoryHint {
  value: string | number;
  result: HintResult;
}

interface GuessHints {
  position:    CategoryHint;
  iconic_team: CategoryHint;
  height_cm:   CategoryHint;
  career_ppg:  CategoryHint;
  career_rpg:  CategoryHint;
  career_apg:  CategoryHint;
  rings:       CategoryHint;
  mvp_awards:  CategoryHint;
}

interface GuessRow {
  name: string;
  hints: GuessHints;
  correct: boolean;
}

interface Player {
  id: number;
  name: string;
}

interface Column {
  key: string;
  label: string;
  width: string;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function cmToFtIn(cm: number): string {
  const totalInches = cm / 2.54;
  const ft = Math.floor(totalInches / 12);
  const inches = Math.round(totalInches % 12);
  return `${ft}'${inches}"`;
}

// ─── Components ───────────────────────────────────────────────────────────────
const COLUMNS: Column[] = [
  { key: "name",        label: "PLAYER", width: "w-36" },
  { key: "position",    label: "POS",    width: "w-14" },
  { key: "iconic_team", label: "TEAM",   width: "w-24" },
  { key: "height_cm",   label: "HEIGHT", width: "w-16" },
  { key: "career_ppg",  label: "PPG",    width: "w-14" },
  { key: "career_rpg",  label: "RPG",    width: "w-14" },
  { key: "career_apg",  label: "APG",    width: "w-14" },
  { key: "rings",       label: "RINGS",  width: "w-14" },
  { key: "mvp_awards",  label: "MVPs",   width: "w-14" },
];

function resultColor(r: HintResult): string {
  if (r === "correct") return "bg-emerald-500 text-white border-emerald-400";
  if (r === "higher" || r === "lower") return "bg-amber-500 text-white border-amber-400";
  if (r === "wrong") return "bg-zinc-700 text-zinc-300 border-zinc-600";
  return "bg-zinc-800 text-zinc-500 border-zinc-700";
}

function Arrow({ dir }: { dir: "higher" | "lower" }) {
  return <span className="ml-1 text-xs font-bold">{dir === "higher" ? "↑" : "↓"}</span>;
}

function Cell({ col, row }: { col: Column; row: GuessRow }) {
  if (col.key === "name") {
    return (
      <td className={`${col.width} px-2 py-3 text-center text-xs font-bold tracking-wide text-white bg-zinc-800 border border-zinc-700 rounded`}>
        {row.name}
      </td>
    );
  }

  const hint = row.hints[col.key as keyof GuessHints];
  const displayValue = col.key === "height_cm" ? cmToFtIn(hint.value as number) : hint.value;

  return (
    <td className={`${col.width} px-2 py-3 text-center text-xs font-bold border rounded ${resultColor(hint.result)}`}>
      {displayValue}
      {hint.result === "higher" && <Arrow dir="higher" />}
      {hint.result === "lower"  && <Arrow dir="lower"  />}
    </td>
  );
}

function GuessTable({ guesses }: { guesses: GuessRow[] }) {
  if (guesses.length === 0) return null;
  return (
    <div className="overflow-x-auto w-full mt-6">
      <table className="border-separate border-spacing-1 mx-auto">
        <thead>
          <tr>
            {COLUMNS.map(col => (
              <th key={col.key} className={`${col.width} px-2 py-1 text-center text-[10px] font-extrabold tracking-widest text-zinc-400`}>
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {guesses.map((row, i) => (
            <tr key={i}>
              {COLUMNS.map(col => (
                <Cell key={col.key} col={col} row={row} />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Legend() {
  return (
    <div className="flex gap-4 mt-4 text-xs text-zinc-400 justify-center flex-wrap">
      <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-emerald-500 inline-block" /> Correct</span>
      <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-amber-500 inline-block" /> Close (↑ higher / ↓ lower)</span>
      <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-zinc-700 inline-block" /> Wrong</span>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
const MAX_GUESSES = 6;

export default function App() {
  const [query, setQuery]               = useState<string>("");
  const [suggestions, setSuggestions]   = useState<Player[]>([]);
  const [guesses, setGuesses]           = useState<GuessRow[]>([]);
  const [gameOver, setGameOver]         = useState<boolean>(false);
  const [won, setWon]                   = useState<boolean>(false);
  const [showDropdown, setShowDropdown] = useState<boolean>(false);
  const [dailyPlayerName, setDailyPlayerName] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Search suggestions from API
  useEffect(() => {
    if (query.length < 2) { setSuggestions([]); return; }
    fetch(`${API}/api/players/search?q=${encodeURIComponent(query)}`)
      .then(res => res.json())
      .then((data: Player[]) => {
        const guessedNames = new Set(guesses.map(g => g.name));
        const filtered = data.filter(p => !guessedNames.has(p.name));
        setSuggestions(filtered.slice(0, 8));
        setShowDropdown(true);
      })
      .catch(err => console.error("Search error:", err));
  }, [query]);

  async function handleSelect(player: Player): Promise<void> {
    if (gameOver) return;
    setQuery("");
    setSuggestions([]);
    setShowDropdown(false);

    try {
      const res = await fetch(`${API}/api/guess`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ playerId: player.id }),
      });
      const result = await res.json();

      // targetName is always present in the response — update it every guess
      if (result.targetName) setDailyPlayerName(result.targetName);

      const row: GuessRow = { name: player.name, hints: result.hints, correct: result.correct };
      const newGuesses = [...guesses, row];
      setGuesses(newGuesses);

      if (result.correct) {
        setWon(true);
        setGameOver(true);
      } else if (newGuesses.length >= MAX_GUESSES) {
        setGameOver(true);
      }
    } catch (err) {
      console.error("Guess error:", err);
    }
  }

  const remaining = MAX_GUESSES - guesses.length;

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col items-center px-4 py-10 font-mono">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="text-5xl mb-2">🏀</div>
        <h1 className="text-4xl font-black tracking-tighter text-white uppercase">
          Hoop<span className="text-orange-400">dle</span>
        </h1>
        <p className="text-zinc-500 text-sm mt-1 tracking-widest uppercase">Guess the NBA Legend</p>
      </div>

      {/* Guess counter */}
      <div className="flex gap-2 mb-6">
        {Array.from({ length: MAX_GUESSES }).map((_, i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded-full border ${
              i < guesses.length
                ? guesses[i].correct
                  ? "bg-emerald-500 border-emerald-500"
                  : "bg-red-500 border-red-500"
                : i === guesses.length && !gameOver
                ? "border-orange-400 bg-orange-400/20 animate-pulse"
                : "border-zinc-600"
            }`}
          />
        ))}
      </div>

      {/* Input */}
      {!gameOver && (
        <div className="relative w-full max-w-sm">
          <input
            ref={inputRef}
            className="w-full bg-zinc-900 border-2 border-zinc-700 focus:border-orange-400 rounded-lg px-4 py-3 text-white placeholder-zinc-500 outline-none text-sm transition-colors"
            placeholder="Type a player name…"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onFocus={() => suggestions.length > 0 && setShowDropdown(true)}
            onBlur={() => setTimeout(() => setShowDropdown(false), 150)}
          />
          {showDropdown && suggestions.length > 0 && (
            <ul className="absolute z-10 w-full mt-1 bg-zinc-900 border border-zinc-700 rounded-lg overflow-hidden shadow-2xl">
              {suggestions.map(p => (
                <li
                  key={p.id}
                  className="px-4 py-2.5 text-sm cursor-pointer hover:bg-zinc-800 text-zinc-200 transition-colors"
                  onMouseDown={() => handleSelect(p)}
                >
                  {p.name}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* Remaining */}
      {!gameOver && (
        <p className="text-zinc-600 text-xs mt-3 tracking-widest uppercase">
          {remaining} guess{remaining !== 1 ? "es" : ""} remaining
        </p>
      )}

      {/* Result banner */}
      {gameOver && (
        <div className={`mt-4 px-6 py-4 rounded-xl text-center border ${won ? "bg-emerald-900/50 border-emerald-600" : "bg-red-900/50 border-red-700"}`}>
          <p className={`text-xl font-black ${won ? "text-emerald-300" : "text-red-300"}`}>
            {won ? "🏆 Nice one!" : "😤 Better luck tomorrow"}
          </p>
          {dailyPlayerName && (
            <p className="text-zinc-300 text-sm mt-1">
              The answer was{" "}
              <span className="font-bold text-white">{dailyPlayerName}</span>
            </p>
          )}
        </div>
      )}

      {/* Guess Table */}
      <GuessTable guesses={guesses} />

      {/* Legend */}
      {guesses.length > 0 && <Legend />}

      {/* Column guide */}
      {guesses.length === 0 && (
        <div className="mt-10 grid grid-cols-2 gap-2 max-w-sm text-xs text-zinc-500">
          {(
            [
              ["POS",    "Position (PG/SG/SF/PF/C)"],
              ["TEAM",   "Most iconic franchise"],
              ["HEIGHT", "Listed height"],
              ["PPG",    "Career points per game"],
              ["RPG",    "Career rebounds per game"],
              ["APG",    "Career assists per game"],
              ["RINGS",  "Championship rings"],
              ["MVPs",   "MVP awards"],
            ] as [string, string][]
          ).map(([abbr, desc]) => (
            <div key={abbr} className="flex gap-2">
              <span className="font-bold text-zinc-400 w-12 shrink-0">{abbr}</span>
              <span>{desc}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
