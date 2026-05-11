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
