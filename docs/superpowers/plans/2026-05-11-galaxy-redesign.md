# LottoPulse Galaxy Redesign — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the stack-of-collapsed-accordion UI with a galaxy-themed, floating-tab deck UI that shows content by default, carries a per-game color identity throughout, and groups features into Numbers / Stars / Lookup decks.

**Architecture:** Single-page React app. New CSS-variable-driven theming layer (`--game-c`, `--game-c2`, `--game-glow`, `--game-soft`) flipped via a `data-game` attribute on a wrapper element. Three deck-specific render branches in `App.tsx`. New presentational components: `Hero`, `DeckTabs`, `ScoringKey`. Existing analysis / data / numerology / astrology logic untouched.

**Tech Stack:** React 19 + Vite + TypeScript + Tailwind CSS v4 + Vitest + React Testing Library. Custom CSS classes coexist with Tailwind utilities.

**Spec:** `docs/superpowers/specs/2026-05-11-galaxy-redesign-design.md`

**Branch:** `redesign/galaxy-ui` (already created off `lottopulse2`)

---

## File Structure

| Path | Action | Responsibility |
|---|---|---|
| `src/index.css` | rewrite | Galaxy background, starfield, CSS variables for game theming, component utility classes (`.panel`, `.game-pill`, `.deck-tab`, `.ball`, `.ball-bonus`, `.btn-game`, `.btn-mystic`, `.input-mystic`, `.deck-shell`) |
| `src/components/Hero.tsx` | create | Logo + game pills + next-draw chips. Replaces `Header.tsx`. |
| `src/components/Hero.test.tsx` | create | Tests for hero |
| `src/components/DeckTabs.tsx` | create | Three pill tabs for `numbers` / `stars` / `lookup` |
| `src/components/DeckTabs.test.tsx` | create | Tests for deck tabs |
| `src/components/ScoringKey.tsx` | create | 3-card footer scoring key |
| `src/components/ScoringKey.test.tsx` | create | Tests for scoring key |
| `src/components/App.tsx` | modify | Add `activeDeck` state, render `<Hero>`, `<DeckTabs>`, one of three deck render fns, `<ScoringKey>`. Wrap in `<div data-game={activeGame} className="theme">`. |
| `src/components/SuggestedPick.tsx` | modify | Strip `useState(open)` accordion, restyle to `.panel` |
| `src/components/AnalysisPanels.tsx` | modify | Strip accordion from `ScoreTable` and `PairsPanel`, restyle to `.panel` |
| `src/components/BonusBallChart.tsx` | modify | Strip accordion, restyle |
| `src/components/DrawLookup.tsx` | modify | Strip accordion, restyle |
| `src/components/NumerologyPick.tsx` | modify | Strip accordion, apply mystic styling, replace inputs with `.input-mystic` and submit with `.btn-mystic` |
| `src/components/AstrologyPick.tsx` | modify | Same as Numerology |
| `src/components/ModeToggle.tsx` | modify | Restyle to themed pills using game CSS vars |
| `src/components/LoadingScreen.tsx` | modify | Remove old purple loader colors; use mystic accent + cosmic feel |
| `src/components/ErrorCard.tsx` | modify | Replace red Tailwind palette with `.panel` glass styling |
| `src/components/Header.tsx` | delete | Replaced by `Hero.tsx` |
| `src/components/Header.test.tsx` | delete | Replaced by `Hero.test.tsx` |
| `src/lib/parse.test.ts` | modify | Add `multiplier: 2` to expected `Draw` in powerball API row test (pre-existing failure) |
| `src/components/SuggestedPick.test.tsx` | modify | No change needed once accordion is stripped — just verify it passes |
| `src/components/BonusBallChart.test.tsx` | modify | Same |
| `src/App.css` | leave or delete | Vite leftover — leftover `src/App.tsx` template still uses it. Leave as-is (out of scope). |

---

## Task 1 — CSS Foundation (galaxy bg, starfield, theme vars, utility classes)

**Files:**
- Modify: `src/index.css`

This task lays down everything later tasks rely on. No tests — CSS only.

- [ ] **Step 1: Replace `src/index.css` entirely with the new theme + utilities**

```css
@import "tailwindcss";

:root {
  color-scheme: dark;

  /* Mystic accent — game-agnostic, used by Numerology + Astrology */
  --mystic: #ff5cc8;
  --mystic-2: #a02080;
  --mystic-glow: rgba(255, 92, 200, 0.5);
  --mystic-soft: rgba(255, 92, 200, 0.10);

  /* Default game theme: Powerball (Nebula warm — pink-magenta) */
  --game-c: #ff5070;
  --game-c2: #ff20a8;
  --game-glow: rgba(255, 80, 160, 0.55);
  --game-soft: rgba(255, 80, 160, 0.10);
}

[data-game="powerball"] {
  --game-c: #ff5070;
  --game-c2: #ff20a8;
  --game-glow: rgba(255, 80, 160, 0.55);
  --game-soft: rgba(255, 80, 160, 0.10);
}

[data-game="megamillions"] {
  --game-c: #50a0ff;
  --game-c2: #7a30ff;
  --game-glow: rgba(120, 100, 255, 0.55);
  --game-soft: rgba(120, 100, 255, 0.10);
}

/* ---------------- Galaxy backdrop ---------------- */

body {
  margin: 0;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  background-color: #02000a;
  color: #e8e6ff;
  min-height: 100vh;
  background-image:
    radial-gradient(ellipse 1200px 800px at 20% 0%, rgba(80, 30, 160, 0.35) 0%, transparent 60%),
    radial-gradient(ellipse 1000px 700px at 80% 30%, rgba(20, 60, 180, 0.28) 0%, transparent 55%),
    radial-gradient(ellipse 900px 600px at 50% 100%, rgba(180, 30, 110, 0.18) 0%, transparent 60%);
  background-attachment: fixed;
}

body::before {
  content: '';
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  background-image:
    radial-gradient(1px 1px at 12% 18%, white 100%, transparent),
    radial-gradient(1px 1px at 28% 62%, rgba(255,255,255,0.7) 100%, transparent),
    radial-gradient(1px 1px at 47% 9%, rgba(255,255,255,0.6) 100%, transparent),
    radial-gradient(1px 1px at 64% 41%, white 100%, transparent),
    radial-gradient(1px 1px at 78% 78%, rgba(255,255,255,0.7) 100%, transparent),
    radial-gradient(1px 1px at 88% 22%, rgba(255,255,255,0.5) 100%, transparent),
    radial-gradient(1.5px 1.5px at 35% 84%, white 100%, transparent),
    radial-gradient(1px 1px at 7% 70%, rgba(255,255,255,0.6) 100%, transparent),
    radial-gradient(1.5px 1.5px at 92% 55%, white 100%, transparent),
    radial-gradient(1px 1px at 55% 28%, rgba(255,255,255,0.5) 100%, transparent);
}

#root {
  position: relative;
  z-index: 1;
}

/* ---------------- Logo ---------------- */

.logo-text {
  font-size: 2rem;
  font-weight: 800;
  letter-spacing: -0.5px;
}

.logo-text .logo-glow {
  background: linear-gradient(135deg, var(--game-c) 0%, color-mix(in oklab, var(--game-c) 50%, white) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 0 30px var(--game-glow);
}

/* ---------------- Game pills ---------------- */

.game-pill {
  padding: 8px 22px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.25s ease;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.04);
  color: #c8c0f0;
}

.game-pill:hover {
  border-color: rgba(255, 255, 255, 0.3);
}

.game-pill.is-active {
  background: linear-gradient(135deg, var(--game-c) 0%, var(--game-c2) 100%);
  color: white;
  border-color: var(--game-c);
  box-shadow: 0 0 24px var(--game-glow), inset 0 1px 0 rgba(255, 255, 255, 0.3);
  text-shadow: 0 0 8px rgba(255, 255, 255, 0.6);
}

/* ---------------- Deck tabs ---------------- */

.deck-tab {
  padding: 10px 18px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.03);
  color: #b8b0e0;
  cursor: pointer;
  transition: all 0.25s ease;
}

.deck-tab:hover {
  border-color: rgba(255, 255, 255, 0.3);
  transform: translateY(-1px);
}

.deck-tab.is-active {
  background: linear-gradient(135deg, var(--game-c) 0%, var(--game-c2) 100%);
  color: white;
  border-color: var(--game-c);
  box-shadow: 0 0 18px var(--game-glow);
}

/* ---------------- Panels ---------------- */

.panel {
  background: rgba(15, 8, 38, 0.55);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  border: 1px solid var(--game-soft);
  border-radius: 18px;
  padding: 18px;
  box-shadow: 0 0 16px var(--game-soft);
}

.panel--mystic {
  border-color: var(--mystic-soft);
  box-shadow: 0 0 16px var(--mystic-soft);
}

.panel-title {
  font-size: 10px;
  letter-spacing: 2.5px;
  text-transform: uppercase;
  margin: 0 0 12px 0;
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--game-c);
}

.panel-title--mystic {
  color: var(--mystic);
}

.panel-title .dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}

/* ---------------- Number balls ---------------- */

.ball {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 14px;
  background: radial-gradient(circle at 30% 30%, #ffffff 0%, #d8d0f0 35%, #6b5fa0 100%);
  color: #1a0a30;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5), inset 0 -3px 6px rgba(0, 0, 0, 0.3);
}

.ball--bonus {
  background: radial-gradient(circle at 30% 30%, color-mix(in oklab, var(--game-c) 30%, white) 0%, var(--game-c) 50%, var(--game-c2) 100%);
  color: white;
  box-shadow: 0 4px 16px var(--game-glow), inset 0 -3px 6px rgba(0, 0, 0, 0.4);
}

/* ---------------- Buttons ---------------- */

.btn-game {
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
  border: 0;
  cursor: pointer;
  background: linear-gradient(135deg, var(--game-c) 0%, var(--game-c2) 100%);
  color: white;
  box-shadow: 0 0 16px var(--game-glow);
  transition: all 0.25s ease;
}

.btn-game:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 0 24px var(--game-glow);
}

.btn-game:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-mystic {
  padding: 10px;
  width: 100%;
  border-radius: 10px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  border: 0;
  cursor: pointer;
  background: linear-gradient(135deg, var(--mystic) 0%, var(--mystic-2) 100%);
  color: white;
  box-shadow: 0 0 20px var(--mystic-glow);
  transition: all 0.25s ease;
}

.btn-mystic:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 0 28px var(--mystic-glow);
}

.btn-mystic:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-ghost {
  background: transparent;
  border: 0;
  color: var(--mystic);
  font-size: 12px;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.btn-ghost:hover {
  color: color-mix(in oklab, var(--mystic) 70%, white);
}

/* ---------------- Inputs ---------------- */

.input-base {
  width: 100%;
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: white;
  padding: 8px 10px;
  border-radius: 8px;
  font-size: 13px;
  transition: all 0.25s ease;
  font-family: inherit;
}

.input-base::placeholder {
  color: rgba(255, 255, 255, 0.3);
}

.input-base:focus {
  outline: none;
  border-color: var(--mystic);
  box-shadow: 0 0 12px var(--mystic-glow);
}

.field-label {
  display: block;
  font-size: 10px;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.6);
  margin-bottom: 4px;
}

.field-label .opt {
  color: rgba(255, 255, 255, 0.4);
  text-transform: none;
  letter-spacing: 0;
  font-size: 9px;
  margin-left: 4px;
}

.privacy-note {
  font-size: 10px;
  color: rgba(255, 255, 255, 0.45);
  font-style: italic;
  margin: 6px 0 0 0;
}

/* ---------------- Deck shell (active deck wrapper) ---------------- */

.deck-shell {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 0 16px;
}

.next-draw {
  display: flex;
  gap: 8px;
  font-size: 10px;
  letter-spacing: 1.5px;
  text-transform: uppercase;
}

.next-draw-item {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  padding: 6px 12px;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  align-items: center;
}

.next-draw-item .game-label-pb {
  color: #ff5070;
}

.next-draw-item .game-label-mm {
  color: #50a0ff;
}

.next-draw-item .date {
  color: white;
  font-weight: 600;
  font-size: 11px;
}
```

- [ ] **Step 2: Manual sanity check — start the dev server**

Run:
```bash
npm run dev
```
Expected: server starts on http://localhost:5173 without CSS errors. Existing UI still renders (will look broken — old components still use `bg-gray-900` etc., that's fine; we restyle each in subsequent tasks). Stop the server (Ctrl+C) once you've confirmed no CSS parse errors.

- [ ] **Step 3: Commit**

```bash
git add src/index.css
git commit -m "feat(css): galaxy backdrop, theme variables, utility classes"
```

---

## Task 2 — Fix the unrelated parse test

**Files:**
- Modify: `src/lib/parse.test.ts:59-65`

This is the only baseline failure unrelated to the redesign. One-line fix.

- [ ] **Step 1: Update the expected `Draw` to include `multiplier: 2`**

Find the test "parses powerball API row — bonus is 6th number in winning_numbers" and change the expected object from:

```ts
expect(parseApiRow('powerball', row)).toEqual<Draw>({
  date: '2024-01-03',
  whites: [6, 18, 26, 46, 54],
  bonus: 12,
  game: 'powerball',
  era: 'current',
})
```

to:

```ts
expect(parseApiRow('powerball', row)).toEqual<Draw>({
  date: '2024-01-03',
  whites: [6, 18, 26, 46, 54],
  bonus: 12,
  game: 'powerball',
  era: 'current',
  multiplier: 2,
})
```

- [ ] **Step 2: Run the test to verify pass**

Run:
```bash
npx vitest run src/lib/parse.test.ts
```
Expected: all 12 tests pass.

- [ ] **Step 3: Commit**

```bash
git add src/lib/parse.test.ts
git commit -m "test(parse): include multiplier in expected powerball API draw"
```

---

## Task 3 — ModeToggle: restyle to themed pills

**Files:**
- Modify: `src/components/ModeToggle.tsx`
- Existing test: `src/components/ModeToggle.test.tsx` (no changes needed — assertions are role-name based)

- [ ] **Step 1: Replace `src/components/ModeToggle.tsx` entirely**

```tsx
import type { Game, Mode } from '../lib/types'
import { GAME_CONFIG } from '../lib/types'

interface Props {
  game: Game
  mode: Mode
  onModeChange: (m: Mode) => void
}

export default function ModeToggle({ game, mode, onModeChange }: Props) {
  const bonusLabel = GAME_CONFIG[game].bonusLabel
  return (
    <div className="flex gap-2 justify-center">
      <button
        onClick={() => onModeChange('full')}
        className={`game-pill${mode === 'full' ? ' is-active' : ''}`}
      >
        Full Pick
      </button>
      <button
        onClick={() => onModeChange('bonus')}
        className={`game-pill${mode === 'bonus' ? ' is-active' : ''}`}
      >
        {bonusLabel} Only
      </button>
    </div>
  )
}
```

- [ ] **Step 2: Run the existing tests to verify they still pass**

Run:
```bash
npx vitest run src/components/ModeToggle.test.tsx
```
Expected: 3 tests pass.

- [ ] **Step 3: Commit**

```bash
git add src/components/ModeToggle.tsx
git commit -m "feat(ui): restyle ModeToggle to themed pills"
```

---

## Task 4 — SuggestedPick: strip accordion + restyle

**Files:**
- Modify: `src/components/SuggestedPick.tsx`
- Existing test: `src/components/SuggestedPick.test.tsx` (no changes needed — content always rendered now)

- [ ] **Step 1: Replace `src/components/SuggestedPick.tsx` entirely**

```tsx
import { useState } from 'react'
import type { Game, Mode, AnalysisResult, Pick } from '../lib/types'
import { GAME_CONFIG } from '../lib/types'

interface Props {
  game: Game
  mode: Mode
  result: AnalysisResult
}

function Ball({ num, bonus = false }: { num: number; bonus?: boolean }) {
  return <div className={`ball${bonus ? ' ball--bonus' : ''}`}>{num}</div>
}

function generateAlternatePick(result: AnalysisResult, variation: number): Pick {
  const pool = result.whiteScores.slice(0, 10)
  let seed = variation * 1664525 + 1013904223
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) & 0x7fffffff
    return seed / 0x7fffffff
  }
  const shuffled = [...pool]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  const chosen = shuffled.slice(0, 5)
  const whites = chosen.map(s => s.number).sort((a, b) => a - b)
  const bonus = result.bonusScores[variation % Math.min(5, result.bonusScores.length)].number
  const confidence = Math.round(chosen.reduce((s, n) => s + n.combined, 0) / 5 * 100)
  return { whites, bonus, confidence }
}

export default function SuggestedPick({ game, mode, result }: Props) {
  const [extraPicks, setExtraPicks] = useState<Pick[]>([])
  const cfg = GAME_CONFIG[game]
  const { pick, bonusPick } = result
  const title = mode === 'bonus' ? `${cfg.bonusLabel} Pick` : 'Suggested Pick'

  function handleGenerateAnother() {
    const variation = extraPicks.length + 1
    setExtraPicks(prev => [...prev, generateAlternatePick(result, variation)])
  }

  return (
    <section className="panel">
      <h2 className="panel-title">
        <span className="dot" />
        {title}
      </h2>

      {mode === 'bonus' ? (
        <div className="flex flex-col items-center gap-3">
          <Ball num={bonusPick.bonus} bonus />
          <p className="text-xs text-gray-300">Confidence {bonusPick.confidence}%</p>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3">
          <div className="flex flex-col gap-3 w-full">
            <div className="flex flex-col items-center gap-2 bg-black/25 rounded-lg py-3 px-2">
              <p className="text-[10px] text-gray-300 uppercase tracking-widest">Pick 1</p>
              <div className="flex flex-wrap justify-center gap-2">
                {pick.whites.map(n => <Ball key={n} num={n} />)}
                <Ball num={pick.bonus} bonus />
              </div>
              <p className="text-xs text-gray-400">Confidence {pick.confidence}%</p>
            </div>

            {extraPicks.map((p, i) => (
              <div key={i} className="flex flex-col items-center gap-2 bg-black/25 rounded-lg py-3 px-2">
                <p className="text-[10px] text-gray-300 uppercase tracking-widest">Pick {i + 2}</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {p.whites.map(n => <Ball key={n} num={n} />)}
                  <Ball num={p.bonus} bonus />
                </div>
                <p className="text-xs text-gray-400">Confidence {p.confidence}%</p>
              </div>
            ))}
          </div>

          <button onClick={handleGenerateAnother} className="btn-game">
            Generate Another
          </button>
        </div>
      )}
    </section>
  )
}
```

- [ ] **Step 2: Run the existing tests to verify they pass**

Run:
```bash
npx vitest run src/components/SuggestedPick.test.tsx
```
Expected: 6 tests pass (was 4 failing before; accordion removal restores them).

- [ ] **Step 3: Commit**

```bash
git add src/components/SuggestedPick.tsx
git commit -m "feat(ui): SuggestedPick — drop accordion, themed balls + button"
```

---

## Task 5 — BonusBallChart: strip accordion + restyle

**Files:**
- Modify: `src/components/BonusBallChart.tsx`
- Existing test: `src/components/BonusBallChart.test.tsx`

- [ ] **Step 1: Replace `src/components/BonusBallChart.tsx` entirely**

```tsx
import type { Game, NumberScore } from '../lib/types'
import { GAME_CONFIG } from '../lib/types'

interface Props {
  game: Game
  scores: NumberScore[]
}

export default function BonusBallChart({ game, scores }: Props) {
  const cfg = GAME_CONFIG[game]
  const sorted = [...scores].sort((a, b) => a.number - b.number)
  const maxApp = Math.max(...sorted.map(s => s.appearances), 1)

  return (
    <section className="panel">
      <h2 className="panel-title">
        <span className="dot" />
        {cfg.bonusLabel} Frequency
      </h2>

      <div className="flex items-end gap-px h-24 overflow-x-auto">
        {sorted.map(s => {
          const pct = s.appearances / maxApp
          return (
            <div key={s.number} className="flex flex-col items-center gap-0.5 flex-1 min-w-[10px]">
              <div
                className="w-full rounded-t-sm flex items-end justify-center"
                style={{
                  height: `${Math.max(pct * 80, 10)}px`,
                  background: 'linear-gradient(180deg, var(--game-c) 0%, var(--game-c2) 110%)',
                  boxShadow: '0 0 6px var(--game-glow)',
                }}
                title={`${s.number}: ${s.appearances}×`}
              >
                <span className="text-[12px] text-black font-bold leading-none mb-0.5">{s.appearances}</span>
              </div>
              <span className="text-[12px] text-gray-300 leading-none">{s.number}</span>
            </div>
          )
        })}
      </div>
      <p className="text-[11px] text-gray-300 mt-2 text-center">Includes all draws from the current era up to the most recent available.</p>
    </section>
  )
}
```

- [ ] **Step 2: Run the existing tests to verify they pass**

Run:
```bash
npx vitest run src/components/BonusBallChart.test.tsx
```
Expected: 3 tests pass.

- [ ] **Step 3: Commit**

```bash
git add src/components/BonusBallChart.tsx
git commit -m "feat(ui): BonusBallChart — drop accordion, themed bars"
```

---

## Task 6 — AnalysisPanels: strip accordions + restyle

**Files:**
- Modify: `src/components/AnalysisPanels.tsx`
- Existing test: `src/components/AnalysisPanels.test.tsx`

- [ ] **Step 1: Replace `src/components/AnalysisPanels.tsx` entirely**

```tsx
import type { Game, Mode, AnalysisResult, NumberScore } from '../lib/types'
import { GAME_CONFIG } from '../lib/types'

interface Props {
  game: Game
  mode: Mode
  result: AnalysisResult
}

function ScoreBar({ value }: { value: number }) {
  return (
    <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
      <div
        className="h-1.5 rounded-full"
        style={{
          width: `${Math.round(value * 100)}%`,
          background: 'linear-gradient(90deg, var(--game-c) 0%, var(--game-c2) 100%)',
        }}
      />
    </div>
  )
}

function ScoreTable({ scores, label }: { scores: NumberScore[]; label: string }) {
  const top = scores.slice(0, 10)
  return (
    <section className="panel">
      <h3 className="panel-title">
        <span className="dot" />
        {label} — Top 10
      </h3>
      <table className="w-full text-xs">
        <thead>
          <tr className="text-gray-300 text-left">
            <th className="pb-2 w-8">#</th>
            <th className="pb-2 w-12">Ball</th>
            <th className="pb-2">Freq</th>
            <th className="pb-2">Recent</th>
            <th className="pb-2">Gap</th>
            <th className="pb-2 text-right w-12">Score</th>
          </tr>
        </thead>
        <tbody>
          {top.map((s, i) => (
            <tr key={s.number} className="border-t border-white/5">
              <td className="py-1.5 text-gray-300">{i + 1}</td>
              <td className="py-1.5 font-bold text-white">{s.number}</td>
              <td className="py-1.5 pr-2"><ScoreBar value={s.freqScore} /></td>
              <td className="py-1.5 pr-2"><ScoreBar value={s.recencyScore} /></td>
              <td className="py-1.5 pr-2"><ScoreBar value={s.gapScore} /></td>
              <td className="py-1.5 text-right" style={{ color: 'var(--game-c)' }}>{(s.combined * 100).toFixed(0)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}

function PairsPanel({ pairs }: { pairs: AnalysisResult['topPairs'] }) {
  if (pairs.length === 0) return null
  return (
    <section className="panel">
      <h3 className="panel-title">
        <span className="dot" />
        Top Co-occurring Pairs
      </h3>
      <div className="flex flex-wrap gap-2">
        {pairs.slice(0, 10).map(p => (
          <span key={`${p.a}-${p.b}`} className="bg-white/10 text-gray-100 text-xs px-2 py-1 rounded-md">
            {p.a} + {p.b} <span className="text-gray-300">({p.count}×)</span>
          </span>
        ))}
      </div>
    </section>
  )
}

export default function AnalysisPanels({ game, mode, result }: Props) {
  const cfg = GAME_CONFIG[game]

  if (mode === 'bonus') {
    return (
      <div className="flex flex-col gap-3">
        <ScoreTable scores={result.bonusScores} label={`${cfg.bonusLabel} Scores`} />
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      <ScoreTable scores={result.whiteScores} label="White Ball Scores" />
      <ScoreTable scores={result.bonusScores} label={`${cfg.bonusLabel} Scores`} />
      <PairsPanel pairs={result.topPairs} />
    </div>
  )
}
```

- [ ] **Step 2: Run the existing tests to verify they pass**

Run:
```bash
npx vitest run src/components/AnalysisPanels.test.tsx
```
Expected: 5 tests pass.

- [ ] **Step 3: Commit**

```bash
git add src/components/AnalysisPanels.tsx
git commit -m "feat(ui): AnalysisPanels — drop accordions, themed bars"
```

---

## Task 7 — DrawLookup: strip accordion + restyle

**Files:**
- Modify: `src/components/DrawLookup.tsx`

- [ ] **Step 1: Replace `src/components/DrawLookup.tsx` entirely**

```tsx
import { useState, useEffect } from 'react'
import type { Game, Draw } from '../lib/types'

interface Props {
  game: Game
  draws: Draw[]
}

function Ball({ num, bonus = false }: { num: number; bonus?: boolean }) {
  return <div className={`ball${bonus ? ' ball--bonus' : ''}`}>{num}</div>
}

export default function DrawLookup({ game, draws }: Props) {
  const [date, setDate] = useState('')
  const [result, setResult] = useState<Draw | null | 'not-found'>(null)

  useEffect(() => {
    if (date) {
      const found = draws.find(d => d.date === date)
      setResult(found ?? 'not-found')
    } else {
      setResult(null)
    }
  }, [game])

  function handleLookup() {
    if (!date) return
    const found = draws.find(d => d.date === date)
    setResult(found ?? 'not-found')
  }

  return (
    <section className="panel">
      <h2 className="panel-title">
        <span className="dot" />
        Draw Date Lookup
      </h2>
      <p className="text-xs text-gray-300 mb-3">Enter a draw date to see the winning numbers.</p>

      <div className="flex gap-2">
        <div className="relative flex-1">
          <input
            type="date"
            value={date}
            onChange={e => { setDate(e.target.value); setResult(null) }}
            className="input-base pr-8"
          />
          {date && (
            <button
              onClick={() => { setDate(''); setResult(null) }}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-300 hover:text-white text-[12px] leading-none"
              aria-label="Clear date"
            >×</button>
          )}
        </div>
        <button onClick={handleLookup} disabled={!date} className="btn-game">
          Look up
        </button>
      </div>

      {result === 'not-found' && (
        <p className="text-xs text-red-400 mt-3">No draw found for that date.</p>
      )}

      {result && result !== 'not-found' && (
        <div className="mt-4 flex flex-col items-center gap-2 bg-black/25 rounded-lg py-3 px-2">
          <p className="text-xs text-gray-300 uppercase tracking-widest">{result.date}</p>
          <div className="flex flex-wrap justify-center gap-2">
            {result.whites.map(n => <Ball key={n} num={n} />)}
            <Ball num={result.bonus} bonus />
          </div>
          {result.multiplier && (
            <p className="text-xs text-gray-300">
              {game === 'powerball' ? 'Power Play' : 'Megaplier'}: <span className="text-lg text-white font-bold">{result.multiplier}×</span>
            </p>
          )}
        </div>
      )}
    </section>
  )
}
```

- [ ] **Step 2: Type-check**

Run:
```bash
npx tsc --noEmit
```
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/DrawLookup.tsx
git commit -m "feat(ui): DrawLookup — drop accordion, themed inputs/button/balls"
```

---

## Task 8 — NumerologyPick: strip accordion + apply mystic styling

**Files:**
- Modify: `src/components/NumerologyPick.tsx`

- [ ] **Step 1: Replace `src/components/NumerologyPick.tsx` entirely**

```tsx
import { useState } from 'react'
import type { Game } from '../lib/types'
import { buildProfile, generateNumerologyPick, type NumerologyProfile } from '../lib/numerology'

interface Props {
  game: Game
}

interface GeneratedPick {
  whites: number[]
  bonus: number
  index: number
}

function Ball({ num, bonus = false }: { num: number; bonus?: boolean }) {
  return <div className={`ball${bonus ? ' ball--bonus' : ''}`}>{num}</div>
}

function ProfileBadge({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex flex-col items-center gap-0.5">
      <span className="text-xs text-gray-300">{label}</span>
      <span className="text-lg font-bold" style={{ color: 'var(--mystic)' }}>{value}</span>
    </div>
  )
}

export default function NumerologyPick({ game }: Props) {
  const [name, setName] = useState('')
  const [dob, setDob] = useState('')
  const [profile, setProfile] = useState<NumerologyProfile | null>(null)
  const [picks, setPicks] = useState<GeneratedPick[]>([])
  const [error, setError] = useState('')

  function handleGenerate() {
    if (!name.trim()) { setError('Please enter your full name.'); return }
    if (!dob) { setError('Please enter your date of birth.'); return }
    setError('')
    const newProfile = buildProfile(name.trim(), dob)
    setProfile(newProfile)
    const first = generateNumerologyPick(newProfile, game, 0)
    setPicks([{ ...first, index: 0 }])
  }

  function handleGenerateAnother() {
    if (!profile) return
    const nextIndex = picks.length
    const next = generateNumerologyPick(profile, game, nextIndex)
    setPicks(prev => [...prev, { ...next, index: nextIndex }])
  }

  return (
    <section className="panel panel--mystic">
      <h2 className="panel-title panel-title--mystic">
        <span className="dot" />
        Numerology Quick Pick
      </h2>
      <p className="privacy-note mb-3">No personal data is collected or shared.</p>

      <p className="text-xs text-gray-300 mb-4">Enter your info to generate a personal pick based on your numerology profile.</p>

      <div className="flex flex-col gap-3 mb-4">
        <div>
          <label className="field-label">Full Name</label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="e.g. Jane Marie Smith"
            className="input-base"
          />
        </div>
        <div>
          <label className="field-label">Date of Birth</label>
          <div className="relative">
            <input
              type="date"
              value={dob}
              onChange={e => setDob(e.target.value)}
              className="input-base pr-8"
            />
            {dob && (
              <button
                onClick={() => setDob('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-300 hover:text-white text-[12px] leading-none"
                aria-label="Clear date"
              >×</button>
            )}
          </div>
        </div>
        {error && <p className="text-xs text-red-400">{error}</p>}
        <button onClick={handleGenerate} className="btn-mystic">
          ✦ Generate My Pick
        </button>
      </div>

      {profile && picks.length > 0 && (
        <div className="border-t border-white/10 pt-4 flex flex-col gap-4">
          <div>
            <p className="text-xs text-gray-300 mb-2 uppercase tracking-widest">Your Numerology Profile</p>
            <div className="flex justify-around flex-wrap gap-y-3">
              <ProfileBadge label="Life Path" value={profile.lifePath} />
              <ProfileBadge label="Expression" value={profile.expression} />
              <ProfileBadge label="Soul Urge" value={profile.soulUrge} />
              <ProfileBadge label="Birthday" value={profile.birthday} />
              <ProfileBadge label="Pers. Year" value={profile.personalYear} />
              <ProfileBadge label="Pers. Day" value={profile.personalDay} />
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {picks.map((pick, i) => (
              <div key={pick.index} className="flex flex-col items-center gap-2 bg-black/25 rounded-lg py-3 px-2">
                <p className="text-xs text-gray-300 uppercase tracking-widest">Pick {i + 1}</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {pick.whites.map(n => <Ball key={n} num={n} />)}
                  <Ball num={pick.bonus} bonus />
                </div>
              </div>
            ))}
          </div>

          <button onClick={handleGenerateAnother} className="btn-ghost">
            Generate another
          </button>
        </div>
      )}
    </section>
  )
}
```

- [ ] **Step 2: Type-check**

Run:
```bash
npx tsc --noEmit
```
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/NumerologyPick.tsx
git commit -m "feat(ui): NumerologyPick — drop accordion, mystic styling"
```

---

## Task 9 — AstrologyPick: strip accordion + apply mystic styling

**Files:**
- Modify: `src/components/AstrologyPick.tsx`

- [ ] **Step 1: Replace `src/components/AstrologyPick.tsx` entirely**

```tsx
import { useState } from 'react'
import type { Game } from '../lib/types'
import { buildNatalChart, type NatalChart } from '../lib/astrology'
import { generateAstrologyPick } from '../lib/astroLucky'

interface Props {
  game: Game
}

interface GeneratedPick {
  whites: number[]
  bonus: number
  index: number
}

async function geocodeCity(query: string): Promise<{ lat: number; lng: number } | null> {
  try {
    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=1`
    const res = await fetch(url, { headers: { Accept: 'application/json' } })
    if (!res.ok) return null
    const data: Array<{ lat: string; lon: string }> = await res.json()
    if (!data.length) return null
    return { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) }
  } catch {
    return null
  }
}

function Ball({ num, bonus = false }: { num: number; bonus?: boolean }) {
  return <div className={`ball${bonus ? ' ball--bonus' : ''}`}>{num}</div>
}

function ChartBadge({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col items-center gap-0.5">
      <span className="text-xs text-gray-300">{label}</span>
      <span className="text-sm font-bold" style={{ color: 'var(--mystic)' }}>{value}</span>
    </div>
  )
}

export default function AstrologyPick({ game }: Props) {
  const [birthDate, setBirthDate] = useState('')
  const [birthTime, setBirthTime] = useState('')
  const [cityState, setCityState] = useState('')
  const [chart, setChart] = useState<NatalChart | null>(null)
  const [picks, setPicks] = useState<GeneratedPick[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleGenerate() {
    if (!birthDate) { setError('Please enter your date of birth.'); return }
    setError('')
    setIsLoading(true)
    try {
      let lat: number | undefined
      let lng: number | undefined
      if (cityState.trim()) {
        const coords = await geocodeCity(cityState.trim())
        if (coords) { lat = coords.lat; lng = coords.lng }
      }
      const natal = buildNatalChart(birthDate, birthTime || undefined, lat, lng)
      const pick = generateAstrologyPick(natal, game, 0)
      setChart(natal)
      setPicks([{ ...pick, index: 0 }])
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong.')
    } finally {
      setIsLoading(false)
    }
  }

  function handleGenerateAnother() {
    if (!chart) return
    const nextIndex = picks.length
    const pick = generateAstrologyPick(chart, game, nextIndex)
    setPicks(prev => [...prev, { ...pick, index: nextIndex }])
  }

  const sun = chart?.planets.find(p => p.name === 'Sun')
  const moon = chart?.planets.find(p => p.name === 'Moon')

  return (
    <section className="panel panel--mystic">
      <h2 className="panel-title panel-title--mystic">
        <span className="dot" />
        Astrology Luck Calculator
      </h2>
      <p className="privacy-note mb-3">No personal data is collected or shared.</p>

      <p className="text-xs text-gray-300 mb-4">
        Generate a pick from your natal chart and today's planetary transits.
      </p>

      <div className="flex flex-col gap-3 mb-4">
        <div>
          <label className="field-label">Date of Birth <span style={{ color: 'var(--mystic)' }}>*</span></label>
          <div className="relative">
            <input
              type="date"
              value={birthDate}
              onChange={e => setBirthDate(e.target.value)}
              onFocus={e => e.target.select()}
              className="input-base pr-8"
            />
            {birthDate && (
              <button
                onClick={() => setBirthDate('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-300 hover:text-white text-[12px] leading-none"
                aria-label="Clear date"
              >×</button>
            )}
          </div>
        </div>

        <div>
          <label className="field-label">
            Birth Time<span className="opt">(optional — enables rising sign)</span>
          </label>
          <div className="relative">
            <input
              type="time"
              value={birthTime}
              onChange={e => setBirthTime(e.target.value)}
              onFocus={e => e.target.select()}
              className="input-base pr-8"
            />
            {birthTime && (
              <button
                onClick={() => setBirthTime('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-300 hover:text-white text-[12px] leading-none"
                aria-label="Clear time"
              >×</button>
            )}
          </div>
        </div>

        <div>
          <label className="field-label">
            Birth City / State<span className="opt">(optional — for rising sign accuracy)</span>
          </label>
          <input
            type="text"
            value={cityState}
            onChange={e => setCityState(e.target.value)}
            placeholder="e.g. Boise, Idaho"
            className="input-base"
          />
        </div>

        {error && <p className="text-xs text-red-400">{error}</p>}

        <button onClick={handleGenerate} disabled={isLoading} className="btn-mystic">
          {isLoading ? 'Calculating...' : '✦ Generate My Pick'}
        </button>
      </div>

      {chart && picks.length > 0 && (
        <div className="border-t border-white/10 pt-4 flex flex-col gap-4">
          <div>
            <p className="text-xs text-gray-300 mb-2 uppercase tracking-widest">Your Natal Chart</p>
            <div className="grid grid-cols-2 gap-3">
              {sun && <ChartBadge label="Sun" value={sun.sign} />}
              {moon && <ChartBadge label="Moon" value={moon.sign} />}
              {chart.ascendant && <ChartBadge label="Rising" value={chart.ascendant.sign} />}
              <ChartBadge label="Moon Phase" value={chart.todayMoonPhaseName} />
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {picks.map((pick, i) => (
              <div key={pick.index} className="flex flex-col items-center gap-2 bg-black/25 rounded-lg py-3 px-2">
                <p className="text-xs text-gray-300 uppercase tracking-widest">Pick {i + 1}</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {pick.whites.map(n => <Ball key={n} num={n} />)}
                  <Ball num={pick.bonus} bonus />
                </div>
              </div>
            ))}
          </div>

          <button onClick={handleGenerateAnother} className="btn-ghost">
            Generate another
          </button>
        </div>
      )}
    </section>
  )
}
```

- [ ] **Step 2: Type-check**

Run:
```bash
npx tsc --noEmit
```
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/AstrologyPick.tsx
git commit -m "feat(ui): AstrologyPick — drop accordion, mystic styling"
```

---

## Task 10 — LoadingScreen + ErrorCard cosmic styling

**Files:**
- Modify: `src/components/LoadingScreen.tsx`
- Modify: `src/components/ErrorCard.tsx`

- [ ] **Step 1: Replace `src/components/LoadingScreen.tsx`**

```tsx
export default function LoadingScreen() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <div
        className="w-12 h-12 rounded-full animate-spin"
        style={{
          border: '4px solid rgba(255, 92, 200, 0.25)',
          borderTopColor: 'var(--mystic)',
          boxShadow: '0 0 24px var(--mystic-glow)',
        }}
      />
      <p className="text-gray-200 text-sm tracking-wider">Fetching draw history…</p>
    </div>
  )
}
```

- [ ] **Step 2: Replace `src/components/ErrorCard.tsx`**

```tsx
interface Props {
  message: string
  onRetry: () => void
}

export default function ErrorCard({ message, onRetry }: Props) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4 px-4">
      <div className="panel max-w-md w-full text-center" style={{ borderColor: 'rgba(255, 60, 90, 0.3)' }}>
        <p className="font-semibold mb-2" style={{ color: '#ff5070' }}>Failed to load data</p>
        <p className="text-gray-200 text-sm mb-4">{message}</p>
        <button onClick={onRetry} className="btn-game">
          Retry
        </button>
      </div>
    </div>
  )
}
```

- [ ] **Step 3: Type-check + run loading/error tests**

Run:
```bash
npx tsc --noEmit
npx vitest run src/components/LoadingScreen.test.tsx src/components/ErrorCard.test.tsx
```
Expected: tsc clean, both tests pass.

- [ ] **Step 4: Commit**

```bash
git add src/components/LoadingScreen.tsx src/components/ErrorCard.tsx
git commit -m "feat(ui): cosmic styling for LoadingScreen + ErrorCard"
```

---

## Task 11 — DeckTabs component (TDD)

**Files:**
- Create: `src/components/DeckTabs.tsx`
- Create: `src/components/DeckTabs.test.tsx`
- Modify: `src/lib/types.ts` (add `DeckId` type)

- [ ] **Step 1: Add `DeckId` type to `src/lib/types.ts`**

Add this line after the existing `Era` type (around line 3):

```ts
export type DeckId = 'numbers' | 'stars' | 'lookup'
```

- [ ] **Step 2: Write the failing test at `src/components/DeckTabs.test.tsx`**

```tsx
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import DeckTabs from './DeckTabs'

describe('DeckTabs', () => {
  it('renders all three deck tabs', () => {
    render(<DeckTabs activeDeck="numbers" onChange={() => {}} />)
    expect(screen.getByRole('button', { name: /numbers/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /stars/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /lookup/i })).toBeInTheDocument()
  })

  it('marks the active deck button with is-active class', () => {
    render(<DeckTabs activeDeck="stars" onChange={() => {}} />)
    expect(screen.getByRole('button', { name: /stars/i }).className).toContain('is-active')
    expect(screen.getByRole('button', { name: /numbers/i }).className).not.toContain('is-active')
  })

  it('calls onChange with the clicked deck id', () => {
    const onChange = vi.fn()
    render(<DeckTabs activeDeck="numbers" onChange={onChange} />)
    fireEvent.click(screen.getByRole('button', { name: /lookup/i }))
    expect(onChange).toHaveBeenCalledWith('lookup')
  })
})
```

- [ ] **Step 3: Run test, verify it fails (component doesn't exist)**

Run:
```bash
npx vitest run src/components/DeckTabs.test.tsx
```
Expected: FAIL with "Cannot find module './DeckTabs'".

- [ ] **Step 4: Create `src/components/DeckTabs.tsx`**

```tsx
import type { DeckId } from '../lib/types'

interface Props {
  activeDeck: DeckId
  onChange: (deck: DeckId) => void
}

const TABS: Array<{ id: DeckId; label: string; icon: string }> = [
  { id: 'numbers', label: 'Numbers', icon: '⬢' },
  { id: 'stars', label: 'Stars', icon: '✦' },
  { id: 'lookup', label: 'Lookup', icon: '🔍' },
]

export default function DeckTabs({ activeDeck, onChange }: Props) {
  return (
    <div className="flex gap-2 justify-center flex-wrap mb-4 px-4">
      {TABS.map(t => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          className={`deck-tab${activeDeck === t.id ? ' is-active' : ''}`}
        >
          <span className="mr-1">{t.icon}</span>{t.label}
        </button>
      ))}
    </div>
  )
}
```

- [ ] **Step 5: Run test to verify pass**

Run:
```bash
npx vitest run src/components/DeckTabs.test.tsx
```
Expected: 3 tests pass.

- [ ] **Step 6: Commit**

```bash
git add src/lib/types.ts src/components/DeckTabs.tsx src/components/DeckTabs.test.tsx
git commit -m "feat(ui): add DeckTabs component + DeckId type"
```

---

## Task 12 — Hero component (replaces Header)

**Files:**
- Create: `src/components/Hero.tsx`
- Create: `src/components/Hero.test.tsx`
- Delete: `src/components/Header.tsx`
- Delete: `src/components/Header.test.tsx`

- [ ] **Step 1: Write failing test at `src/components/Hero.test.tsx`**

```tsx
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import Hero from './Hero'

describe('Hero', () => {
  it('renders the LottoPulse logo', () => {
    render(<Hero activeGame="powerball" onGameChange={() => {}} />)
    expect(screen.getByText(/lotto/i)).toBeInTheDocument()
    expect(screen.getByText(/pulse/i)).toBeInTheDocument()
  })

  it('renders both game pills', () => {
    render(<Hero activeGame="powerball" onGameChange={() => {}} />)
    expect(screen.getByRole('button', { name: /powerball/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /mega millions/i })).toBeInTheDocument()
  })

  it('marks the active game pill with is-active', () => {
    render(<Hero activeGame="megamillions" onGameChange={() => {}} />)
    expect(screen.getByRole('button', { name: /mega millions/i }).className).toContain('is-active')
    expect(screen.getByRole('button', { name: /powerball/i }).className).not.toContain('is-active')
  })

  it('calls onGameChange when a game pill is clicked', () => {
    const onChange = vi.fn()
    render(<Hero activeGame="powerball" onGameChange={onChange} />)
    fireEvent.click(screen.getByRole('button', { name: /mega millions/i }))
    expect(onChange).toHaveBeenCalledWith('megamillions')
  })

  it('renders next-draw chips for both games', () => {
    render(<Hero activeGame="powerball" onGameChange={() => {}} />)
    // The chips render the labels 'Powerball' and 'Mega Millions' inside .next-draw
    const draws = document.querySelectorAll('.next-draw-item')
    expect(draws.length).toBe(2)
  })
})
```

- [ ] **Step 2: Run test, verify it fails (component doesn't exist)**

Run:
```bash
npx vitest run src/components/Hero.test.tsx
```
Expected: FAIL with "Cannot find module './Hero'".

- [ ] **Step 3: Create `src/components/Hero.tsx`**

```tsx
import type { Game } from '../lib/types'
import { GAME_CONFIG } from '../lib/types'

interface Props {
  activeGame: Game
  onGameChange: (g: Game) => void
}

const DRAW_DAYS: Record<Game, number[]> = {
  powerball: [1, 3, 6],
  megamillions: [2, 5],
}

function getNextDrawDate(game: Game): string {
  const days = DRAW_DAYS[game]
  const today = new Date().getDay()
  let daysUntil = 7
  for (const d of days) {
    let diff = d - today
    if (diff < 0) diff += 7
    if (diff < daysUntil) daysUntil = diff
  }
  if (daysUntil === 0) return 'Tonight'
  const next = new Date()
  next.setDate(next.getDate() + daysUntil)
  return next.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
}

export default function Hero({ activeGame, onGameChange }: Props) {
  return (
    <header className="flex flex-col items-center gap-4 py-6 px-4">
      <h1 className="logo-text">
        Lotto<span className="logo-glow">Pulse</span>
      </h1>
      <div className="flex gap-2">
        {(['powerball', 'megamillions'] as Game[]).map(game => (
          <button
            key={game}
            onClick={() => onGameChange(game)}
            className={`game-pill${activeGame === game ? ' is-active' : ''}`}
          >
            {GAME_CONFIG[game].label}
          </button>
        ))}
      </div>
      <div className="next-draw">
        {(['powerball', 'megamillions'] as Game[]).map(game => (
          <div key={game} className="next-draw-item">
            <span className={game === 'powerball' ? 'game-label-pb' : 'game-label-mm'}>{GAME_CONFIG[game].label}</span>
            <span className="date">{getNextDrawDate(game)}</span>
          </div>
        ))}
      </div>
    </header>
  )
}
```

- [ ] **Step 4: Run test to verify pass**

Run:
```bash
npx vitest run src/components/Hero.test.tsx
```
Expected: 5 tests pass.

- [ ] **Step 5: Delete the old Header files**

Run:
```bash
git rm src/components/Header.tsx src/components/Header.test.tsx
```

- [ ] **Step 6: Commit**

```bash
git add src/components/Hero.tsx src/components/Hero.test.tsx
git commit -m "feat(ui): add Hero component, remove old Header"
```

---

## Task 13 — ScoringKey component

**Files:**
- Create: `src/components/ScoringKey.tsx`
- Create: `src/components/ScoringKey.test.tsx`

- [ ] **Step 1: Write failing test at `src/components/ScoringKey.test.tsx`**

```tsx
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import ScoringKey from './ScoringKey'

describe('ScoringKey', () => {
  it('renders the three signal labels', () => {
    render(<ScoringKey />)
    expect(screen.getByText(/frequency/i)).toBeInTheDocument()
    expect(screen.getByText(/recency/i)).toBeInTheDocument()
    expect(screen.getByText(/^gap$/i)).toBeInTheDocument()
  })

  it('renders the three weights', () => {
    render(<ScoringKey />)
    const weights = screen.getAllByText(/35%|30%/)
    expect(weights.length).toBe(3)
  })
})
```

- [ ] **Step 2: Run test, verify it fails**

Run:
```bash
npx vitest run src/components/ScoringKey.test.tsx
```
Expected: FAIL.

- [ ] **Step 3: Create `src/components/ScoringKey.tsx`**

```tsx
interface Signal {
  icon: string
  label: string
  weight: string
  desc: string
}

const SIGNALS: Signal[] = [
  { icon: '📈', label: 'Frequency', weight: '35%', desc: 'All-time appearances in current era' },
  { icon: '⚡', label: 'Recency', weight: '35%', desc: 'Hits in the last 104 draws (~1 year)' },
  { icon: '⏳', label: 'Gap', weight: '30%', desc: 'How overdue vs. its own average' },
]

export default function ScoringKey() {
  return (
    <section className="px-4 mt-6">
      <div className="bg-black/40 border border-white/10 rounded-2xl p-5">
        <p className="text-xs uppercase tracking-[3px] text-center mb-4" style={{ color: '#8a7ad6' }}>
          ★ How picks are generated
        </p>
        <div className="grid grid-cols-3 gap-3">
          {SIGNALS.map(s => (
            <div key={s.label} className="text-center px-2">
              <div className="text-2xl mb-1">{s.icon}</div>
              <div className="text-xs font-bold text-white">{s.label}</div>
              <div className="text-[10px] tracking-wider" style={{ color: 'var(--game-c)' }}>{s.weight}</div>
              <div className="text-[10px] text-white/50 mt-1 leading-snug">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Run test to verify pass**

Run:
```bash
npx vitest run src/components/ScoringKey.test.tsx
```
Expected: 2 tests pass.

- [ ] **Step 5: Commit**

```bash
git add src/components/ScoringKey.tsx src/components/ScoringKey.test.tsx
git commit -m "feat(ui): add ScoringKey footer component"
```

---

## Task 14 — Wire it all together in App.tsx

**Files:**
- Modify: `src/components/App.tsx`

- [ ] **Step 1: Replace `src/components/App.tsx` entirely**

```tsx
import { useState, useEffect, useCallback } from 'react'
import pbCsv from '../data/powerball-1992-2009.csv?raw'
import mmCsv from '../data/megamillions-1996-2001.csv?raw'
import { parseCsv, parseApiRow, mergeAndDedup } from '../lib/parse'
import { saveToCache, loadFromCache, isCacheValid } from '../lib/cache'
import { analyze } from '../lib/analysis'
import type { Game, Mode, DeckId, GameData, CachedAppData, AnalysisResult } from '../lib/types'
import Hero from './Hero'
import DeckTabs from './DeckTabs'
import ModeToggle from './ModeToggle'
import SuggestedPick from './SuggestedPick'
import AnalysisPanels from './AnalysisPanels'
import BonusBallChart from './BonusBallChart'
import NumerologyPick from './NumerologyPick'
import AstrologyPick from './AstrologyPick'
import DrawLookup from './DrawLookup'
import ScoringKey from './ScoringKey'
import LoadingScreen from './LoadingScreen'
import ErrorCard from './ErrorCard'

const API_BASE = 'https://data.ny.gov/resource'
const PB_RESOURCE = 'd6yy-54nr'
const MM_RESOURCE = '5xaw-6ayf'
const LIMIT = 10000

async function fetchGameData(game: Game): Promise<GameData> {
  const resource = game === 'powerball' ? PB_RESOURCE : MM_RESOURCE
  const url = `${API_BASE}/${resource}.json?$limit=${LIMIT}&$order=draw_date+DESC`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${game} API returned ${res.status}`)
  const rows: Record<string, string>[] = await res.json()
  const apiDraws = rows.map(r => parseApiRow(game, r))

  const csvText = game === 'powerball' ? pbCsv : mmCsv
  const csvDraws = parseCsv(game, csvText)

  const draws = mergeAndDedup(csvDraws, apiDraws)
  const currentEraDraws = draws.filter(d => d.era === 'current')
  return { game, draws, currentEraDraws, fetchedAt: Date.now() }
}

type AppState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; pb: GameData; mm: GameData }

export default function App() {
  const [appState, setAppState] = useState<AppState>({ status: 'loading' })
  const [activeGame, setActiveGame] = useState<Game>('powerball')
  const [mode, setMode] = useState<Mode>('full')
  const [activeDeck, setActiveDeck] = useState<DeckId>('numbers')

  const load = useCallback(async () => {
    setAppState({ status: 'loading' })
    try {
      const cached = loadFromCache()
      if (cached && isCacheValid(cached)) {
        setAppState({ status: 'ready', pb: cached.powerball, mm: cached.megamillions })
        return
      }
      const [pb, mm] = await Promise.all([fetchGameData('powerball'), fetchGameData('megamillions')])
      const cacheData: CachedAppData = { powerball: pb, megamillions: mm, cachedAt: Date.now() }
      saveToCache(cacheData)
      setAppState({ status: 'ready', pb, mm })
    } catch (err) {
      setAppState({ status: 'error', message: err instanceof Error ? err.message : 'Unknown error' })
    }
  }, [])

  useEffect(() => { load() }, [load])

  const handleGameChange = (g: Game) => {
    setActiveGame(g)
    setMode('full')
  }

  if (appState.status === 'loading') {
    return (
      <div data-game={activeGame}>
        <LoadingScreen />
      </div>
    )
  }
  if (appState.status === 'error') {
    return (
      <div data-game={activeGame}>
        <ErrorCard message={appState.message} onRetry={load} />
      </div>
    )
  }

  const gameData = activeGame === 'powerball' ? appState.pb : appState.mm
  const result: AnalysisResult = analyze(gameData.currentEraDraws, activeGame)

  return (
    <div data-game={activeGame} className="max-w-2xl mx-auto pb-10">
      <Hero activeGame={activeGame} onGameChange={handleGameChange} />
      <DeckTabs activeDeck={activeDeck} onChange={setActiveDeck} />

      {activeDeck === 'numbers' && (
        <div className="deck-shell">
          <ModeToggle game={activeGame} mode={mode} onModeChange={setMode} />
          <SuggestedPick game={activeGame} mode={mode} result={result} />
          <BonusBallChart game={activeGame} scores={result.bonusScores} />
          <AnalysisPanels game={activeGame} mode={mode} result={result} />
        </div>
      )}

      {activeDeck === 'stars' && (
        <div className="deck-shell">
          <NumerologyPick game={activeGame} />
          <AstrologyPick game={activeGame} />
        </div>
      )}

      {activeDeck === 'lookup' && (
        <div className="deck-shell">
          <DrawLookup game={activeGame} draws={gameData.draws} />
        </div>
      )}

      <ScoringKey />

      <footer className="pb-6 mt-6 flex justify-center px-4">
        <div className="bg-black/40 border border-white/10 rounded-xl px-4 py-3 flex flex-col gap-1 text-center text-xs">
          <span style={{ color: 'var(--game-c)' }}>{gameData.currentEraDraws.length} current-era draws analysed · data via NY Open Data</span>
          <span className="text-orange-300/80">For entertainment purposes only.</span>
        </div>
      </footer>
    </div>
  )
}
```

- [ ] **Step 2: Type-check**

Run:
```bash
npx tsc --noEmit
```
Expected: no errors.

- [ ] **Step 3: Run the entire test suite**

Run:
```bash
npx vitest run
```
Expected: all tests pass (should be ~55 tests across 11 files now). Note: `Header.test.tsx` is gone, replaced by `Hero.test.tsx` (5 tests) and `DeckTabs.test.tsx` (3 tests) and `ScoringKey.test.tsx` (2 tests).

- [ ] **Step 4: Manual UI smoke test**

Run:
```bash
npm run dev
```

Open http://localhost:5173 and verify:
1. Galaxy backdrop renders (deep purple-blue gradients + tiny stars)
2. "LottoPulse" logo with pink-magenta glow visible
3. Powerball pill is active by default; click Mega Millions — every glow re-tints to blue-violet
4. Three deck tabs: Numbers, Stars, Lookup
5. Numbers deck shows ModeToggle, SuggestedPick (with Generate Another button), BonusBallChart (bars colored by current game), AnalysisPanels (3 score panels visible, none collapsed)
6. Stars deck shows Numerology form (Name + DOB) and Astrology form (DOB required, Time + City optional). Both use pink mystic styling regardless of active game.
7. Lookup deck shows DrawLookup with date input
8. ModeToggle inside Numbers deck switches between Full/Bonus
9. ScoringKey visible at bottom: 3 cards (Frequency 35%, Recency 35%, Gap 30%)
10. Switching games does NOT reset the active deck
11. No collapsed accordions anywhere — all content visible by default

Stop the server (Ctrl+C) once verified.

- [ ] **Step 5: Commit**

```bash
git add src/components/App.tsx
git commit -m "feat(ui): wire Hero + DeckTabs + decks + ScoringKey into App"
```

---

## Task 15 — Final verification + production build

**Files:** none modified

- [ ] **Step 1: Run the full test suite one more time**

Run:
```bash
npx vitest run
```
Expected: 0 failures.

- [ ] **Step 2: Type-check**

Run:
```bash
npx tsc --noEmit
```
Expected: no errors.

- [ ] **Step 3: Production build**

Run:
```bash
npm run build
```
Expected: build succeeds, `dist/` directory written, no errors.

- [ ] **Step 4: Verify the production build serves correctly**

Run:
```bash
npm run preview
```
Open http://localhost:4173 and verify the same 11 UI items as Task 14 Step 4. Stop the preview server.

- [ ] **Step 5: Final summary commit (if any housekeeping needed)**

If there's nothing left to commit, skip. Otherwise:
```bash
git status
# fix anything outstanding
git add ...
git commit -m "chore: <whatever>"
```

- [ ] **Step 6: Print final status**

Run:
```bash
git log --oneline lottopulse2..HEAD
echo "---"
git status
```
Expected: ~14 commits showing the redesign work, clean working tree.

---

## Done

Branch `redesign/galaxy-ui` is ready. The user can:
- Test it locally with `npm run dev`
- Compare against `lottopulse2` (the original)
- Merge to `lottopulse2` when satisfied (`git checkout lottopulse2 && git merge redesign/galaxy-ui`)
- Push: `git push -u origin redesign/galaxy-ui`
