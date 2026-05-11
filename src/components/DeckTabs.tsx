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
