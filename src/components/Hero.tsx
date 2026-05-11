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
