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
