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
