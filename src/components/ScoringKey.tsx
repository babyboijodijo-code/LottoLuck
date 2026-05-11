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
