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
