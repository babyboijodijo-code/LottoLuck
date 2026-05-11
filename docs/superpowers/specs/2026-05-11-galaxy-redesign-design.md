# LottoLuck — Galaxy Redesign

**Date:** 2026-05-11
**Branch:** `redesign/galaxy-ui` (off `lottopulse2`)
**Scope:** UI/UX overhaul. Zero changes to data fetching, caching, parsing, analysis, numerology, or astrology logic.

## Goal

Replace the current stack-of-collapsed-accordions UI with a clean, futuristic, deep-space aesthetic that:

- Reduces visual noise — content is visible by default, no `▾` clicking required
- Groups related features into three distinct "decks" navigated by floating tab pills
- Carries a consistent per-game color identity throughout the page
- Treats the existing hero image's galaxy/deep-space mood as the design language for the whole app

## Layout — Floating Tabs / Decks

```
┌──────────────────────────────────────────────────┐
│  HERO                                            │
│  ─ Logo "LottoLuck" (gradient + glow)            │
│  ─ Game pills:  [Powerball]  [Mega Millions]     │
│  ─ Next-draw chips                               │
├──────────────────────────────────────────────────┤
│  DECK TABS:  [⬢ Numbers] [✦ Stars] [🔍 Lookup]   │
├──────────────────────────────────────────────────┤
│  ACTIVE DECK PANEL (everything inside is open)   │
│                                                  │
│   Numbers deck:                                  │
│     - ModeToggle (Full / Bonus Only)             │
│     - SuggestedPick                              │
│     - BonusBallChart                             │
│     - AnalysisPanels (white scores, bonus, pairs)│
│                                                  │
│   Stars deck:                                    │
│     - NumerologyPick (form + result)             │
│     - AstrologyPick (form + result)              │
│                                                  │
│   Lookup deck:                                   │
│     - DrawLookup (date input + result)           │
│                                                  │
├──────────────────────────────────────────────────┤
│  SCORING KEY (3-card row, always visible)        │
│   📈 Frequency 35% · ⚡ Recency 35% · ⏳ Gap 30% │
├──────────────────────────────────────────────────┤
│  Footer disclaimer ("entertainment only" etc.)   │
└──────────────────────────────────────────────────┘
```

### Deck behavior

- Default active deck on app load: `numbers`.
- Switching games does **not** reset the active deck.
- Switching games **does** reset Numbers-deck `mode` to `'full'` (existing behavior preserved).
- Tab switch is instant — no animation beyond the hover/active glow on the pills themselves.

## Color Identity — Nebula Hybrid

Each game owns a 2-stop gradient and matching halo/soft tones.

| Token | Powerball | Mega Millions |
|---|---|---|
| `--game-c` (primary) | `#ff5070` | `#50a0ff` |
| `--game-c2` (gradient end) | `#ff20a8` | `#7a30ff` |
| `--game-glow` | `rgba(255, 80, 160, 0.55)` | `rgba(120, 100, 255, 0.55)` |
| `--game-soft` | `rgba(255, 80, 160, 0.10)` | `rgba(120, 100, 255, 0.10)` |

### How it propagates

- The four `--game-*` variables live on a wrapping element (e.g. `<div className="theme">` around the app body, or set on `<body>` itself via a `data-game` attribute).
- All themed components (`game-pill`, `deck-tab`, `panel`, `ball.bonus`, `mini-btn`, etc.) reference `var(--game-*)` instead of hard-coded colors.
- Switching games is a single `setActiveGame(...)` state change; CSS variables flip and every glow/border re-tints.

### Mystic accent (game-agnostic)

Numerology and Astrology cards keep their own pink magenta accent (`#ff5cc8`), independent of the active game's color. This visually marks the Stars deck as a different category of pick.

## Background Treatment

Applied to `<body>` (or top-level wrapper):

- **Base:** `#02000a` (near-black with violet undertone)
- **Nebula gradient layers** (fixed, not scrolling):
  ```css
  background-image:
    radial-gradient(ellipse 1200px 800px at 20% 0%, rgba(80, 30, 160, 0.35) 0%, transparent 60%),
    radial-gradient(ellipse 1000px 700px at 80% 30%, rgba(20, 60, 180, 0.28) 0%, transparent 55%),
    radial-gradient(ellipse 900px 600px at 50% 100%, rgba(180, 30, 110, 0.18) 0%, transparent 60%);
  background-attachment: fixed;
  ```
- **Starfield:** `body::before` with ~10 single-pixel radial-gradient dots at fixed positions for static stars. No animation, no images.

The existing hero image (`hero.png` etc. inside `assets/`) is not used — the hero is purely typographic over the cosmic backdrop. (The image can stay in `assets/` for now; we don't delete it.)

## Component Styling — Subtle Glow

Common rules:

- Transitions: 200–300ms, hover/active state only. No pulse, no breathing, no scale-on-active.
- Glow = `box-shadow` with the appropriate `--game-glow` (or `--mystic-glow`) and 24px blur.
- All panels use `backdrop-filter: blur(12px)` over `rgba(15, 8, 38, 0.55)` — glassmorphic.

### Element specs (reference, not exhaustive)

| Element | Idle | Hover | Active |
|---|---|---|---|
| Game pill | white-on-transparent, 1px subtle border | border + soft halo | gradient fill `--game-c`→`--game-c2`, halo `--game-glow` |
| Deck tab | white-on-transparent | border-color fades in, slight halo | gradient fill, halo |
| Panel | glass + 1px `--game-soft` border | (no hover state) | n/a |
| Number ball (white) | radial-gradient sphere (white→lavender→dark) | n/a | n/a |
| Number ball (bonus) | radial-gradient using `--game-c`→`--game-c2`, halo | n/a | n/a |
| Mystic button | gradient using mystic accent colors, halo | translateY(-1px), brighter halo | n/a |
| Mini button (stats) | gradient using `--game-c`→`--game-c2`, halo | brighter halo | n/a |
| Form input | dark fill, 1px subtle border | n/a | border-color → mystic accent + halo |

## The Scoring Key (Footer)

3-column card row, always visible at the bottom:

| Icon | Label | Weight | One-liner |
|---|---|---|---|
| 📈 | Frequency | 35% | All-time appearances in current era |
| ⚡ | Recency | 35% | Hits in the last 104 draws (~1 year) |
| ⏳ | Gap | 30% | How overdue vs. its own average |

Above the row: small all-caps label "★ How picks are generated".
Below: existing footer disclaimer ("X current-era draws analysed", "For entertainment only").

## File Changes

### New files

| Path | Purpose |
|---|---|
| `src/components/Hero.tsx` | Logo + game pills + next-draw chips. Replaces current `Header.tsx`. Inherits draw-date logic from there. |
| `src/components/DeckTabs.tsx` | Three floating pill tabs (`numbers` / `stars` / `lookup`). Receives `activeDeck` + `onChange`. |
| `src/components/ScoringKey.tsx` | 3-card scoring key footer row. |
| `src/components/Hero.test.tsx` | Tests for the hero (renders pills, calls `onGameChange`, draw-date logic). |
| `src/components/DeckTabs.test.tsx` | Tests for the deck tabs (renders three, calls `onChange`, marks active). |

### Modified files

| Path | Change |
|---|---|
| `src/components/App.tsx` | Add `activeDeck` state. Render `<Hero>`, `<DeckTabs>`, then exactly one of three deck render functions, then `<ScoringKey>`. Drop the linear stack of every section. |
| `src/components/SuggestedPick.tsx` | Strip `useState(open)`, `▾`, and outer collapsible `<button>`. Apply new `.panel` class. Content always rendered. |
| `src/components/AnalysisPanels.tsx` | Same as above for both `ScoreTable` and `PairsPanel`. Always-open. |
| `src/components/BonusBallChart.tsx` | Apply new panel styling; verify it doesn't have an accordion (will check during implementation). |
| `src/components/NumerologyPick.tsx` | Strip accordion. Apply new mystic panel + button styling. Form remains unchanged. |
| `src/components/AstrologyPick.tsx` | Same as Numerology. Form remains unchanged. |
| `src/components/DrawLookup.tsx` | Strip accordion. Apply new panel styling. |
| `src/components/ModeToggle.tsx` | Restyle to themed pills (uses `--game-c` for active state). |
| `src/components/LoadingScreen.tsx` | Apply cosmic styling (galaxy bg + starfield consistent with rest of app). |
| `src/components/ErrorCard.tsx` | Apply cosmic styling. |
| `src/index.css` | Add CSS variables for `--game-c`, `--game-c2`, `--game-glow`, `--game-soft`, `--mystic`, `--mystic-glow`, `--mystic-soft`. Add base classes (`.panel`, `.deck`, `.game-pill`, `.deck-tab`, `.ball`, `.btn-mystic`, `.btn-game`). Add galaxy background + starfield. |
| `src/App.css` | Strip if obsolete after `index.css` consolidation. |
| `src/lib/parse.test.ts` | Fix the unrelated stale assertion (`multiplier: 2` missing from expected `Draw`). |

### Deleted files

| Path | Reason |
|---|---|
| `src/components/Header.tsx` | Replaced by `Hero.tsx`. Draw-date helpers move into `Hero.tsx` (or a small `lib/drawSchedule.ts` if cleaner). |
| `src/components/Header.test.tsx` | Replaced by `Hero.test.tsx`. |

### Files explicitly untouched

- `src/lib/analysis.ts`, `analysis.test.ts`
- `src/lib/cache.ts`, `cache.test.ts`
- `src/lib/parse.ts` (only the test changes)
- `src/lib/numerology.ts`
- `src/lib/astrology.ts`, `astroLucky.ts`, `astronomia.d.ts`
- `src/lib/types.ts` — possibly add a `DeckId` type alias; no other changes.
- `src/data/*.csv`
- `src/main.tsx`
- `vite.config.ts`, `tsconfig*.json`, `eslint.config.js`, `netlify.toml`
- `index.html`

## Testing

### Existing tests

- All `lib/*.test.ts` continue to pass unchanged.
- `parse.test.ts` gets a one-line fix (add `multiplier: 2` to the expected `Draw`).
- `SuggestedPick.test.tsx`, `BonusBallChart.test.tsx`, `AnalysisPanels.test.tsx` — assertions update from "click to open then check" to "check directly" (since accordion is gone).
- `ModeToggle.test.tsx`, `LoadingScreen.test.tsx`, `ErrorCard.test.tsx` — update class assertions if they hard-code old Tailwind classes; behavior should remain.
- `Header.test.tsx` — replaced with `Hero.test.tsx` (effectively a rename + minor adjustments since pills + draw-date logic stay).

### New tests

- `Hero.test.tsx` — renders both game pills, calls `onGameChange` on click, marks active pill, renders next-draw chips with correct labels.
- `DeckTabs.test.tsx` — renders all three tabs, calls `onChange` with correct deck id, applies "active" class to the right tab.
- `App.test.tsx` (if not present) — basic smoke: renders hero, tabs, default Numbers deck, switching tabs swaps content, switching games preserves active deck.

### Manual / UI verification

Per project CLAUDE.md instructions, before claiming UI work complete:

1. `npm run dev` and load http://localhost:5173
2. Verify:
   - Galaxy background renders
   - Game pills switch the page color identity (every glow re-tints)
   - Deck tabs switch content correctly
   - Numerology and Astrology forms still accept input + generate picks
   - DrawLookup still finds draws by date
   - ModeToggle still toggles inside Numbers deck
   - Mystic accent stays pink regardless of active game
   - Scoring key visible at bottom

## Out of Scope

- New features (no new pick generators, no new analysis signals, no new data sources)
- Renaming "LottoPulse" → "LottoLuck" anywhere it still says LottoPulse (logo word change is part of this redesign; deeper rename like package.json `name` field is separate)
- Mobile/responsive deep-tuning beyond what the existing code already handles (max-w-2xl, flex wrap)
- Accessibility audit beyond keeping current keyboard/focus behavior intact (form fields, buttons remain focusable)
- Replacing the existing `hero.png` asset

## Risks / Open Questions

- **Tailwind v4 + custom CSS interaction.** The new `--game-*` variables and base classes go into `index.css`. Tailwind v4 uses `@import "tailwindcss"`; custom layers should slot in cleanly via `@layer components` if needed. To verify during implementation.
- **Logo word.** Current `Header.tsx` says "Lotto**Pulse**". The new `Hero.tsx` will say "Lotto**Luck**" (matching the repo name and mockups). If you want to keep "Pulse", flag now.
- **`hero.png` use.** The current asset is referenced in the leftover Vite-template `src/App.tsx` (which is unmounted), not in the actual `src/components/App.tsx`. The new design doesn't need it. We'll leave it on disk; can delete in a follow-up if confirmed unused.
