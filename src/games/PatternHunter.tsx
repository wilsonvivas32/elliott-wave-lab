import { useState } from 'react'
import { Chart, type ChartMarker } from '../components/Chart'
import { useI18n } from '../i18n/I18nContext'
import { patternLabel, ruleLabel } from '../i18n'
import type { HunterChallenge, PatternId } from '../types'

type Props = {
  challenge: HunterChallenge
  streak: number
  onDone: (correct: boolean, stars: number) => void
}

export function PatternHunter({ challenge, streak, onDone }: Props) {
  const { tx, lang } = useI18n()
  const [choice, setChoice] = useState<PatternId | null>(null)
  const [wave, setWave] = useState<string | null>(null)
  const [hint, setHint] = useState(false)
  const [ok, setOk] = useState<boolean | null>(null)
  const [tries, setTries] = useState(0)

  const markers: ChartMarker[] = challenge.chart.pivots.map((p, i) => ({
    index: p.index,
    label: challenge.chart.labels[i] ?? '',
    tone: wave && challenge.chart.labels[i] === wave ? 'rose' : 'amber',
  }))

  const submit = () => {
    const correct =
      challenge.mode === 'identify' ? choice === challenge.answer : wave === challenge.violationWave
    const nextTries = tries + 1
    setTries(nextTries)
    setOk(correct)
    onDone(correct, correct ? (nextTries === 1 ? 3 : nextTries === 2 ? 2 : 1) : 0)
  }

  const mult = 1 + Math.min(streak, 8) * 0.15

  return (
    <div className="play-panel">
      <p className="help">{challenge.mode === 'identify' ? tx('hunterHelpIdentify') : tx('hunterHelpViolate')}</p>
      <p className="muted">
        {tx('multiplier')}: ×{mult.toFixed(2)}
      </p>
      <Chart
        candles={challenge.chart.candles}
        pivots={challenge.chart.pivots}
        markers={markers}
        lines={challenge.chart.pivots.slice(1).map((p, i) => ({
          from: challenge.chart.pivots[i].index,
          to: p.index,
          tone: 'cyan' as const,
        }))}
        clickable={challenge.mode === 'violation'}
        onCandleClick={(index) => {
          const piv = challenge.chart.pivots.reduce((best, p) =>
            Math.abs(p.index - index) < Math.abs(best.index - index) ? p : best,
          )
          const i = challenge.chart.pivots.findIndex((p) => p.index === piv.index)
          setWave(challenge.chart.labels[i] ?? null)
        }}
      />
      {challenge.mode === 'identify' ? (
        <div className="choice-grid">
          {challenge.options.map((opt) => (
            <button
              key={opt}
              type="button"
              className={choice === opt ? 'choice active' : 'choice'}
              onClick={() => setChoice(opt)}
              data-testid={`pattern-${opt}`}
            >
              {patternLabel(lang, opt)}
            </button>
          ))}
        </div>
      ) : (
        <p className="help">
          {tx('clickWave')}: {wave ?? '—'}
        </p>
      )}
      <div className="row">
        <button type="button" className="ghost" onClick={() => setHint((h) => !h)}>
          {hint ? tx('hideHint') : tx('hint')}
        </button>
        <button type="button" className="primary" onClick={submit} data-testid="submit-hunter">
          {tx('submit')}
        </button>
      </div>
      {hint && <p className="hint">{tx(challenge.hintKey as 'hintCycle')}</p>}
      {ok != null && (
        <div className={`feedback ${ok ? 'good' : 'bad'}`} data-testid="feedback">
          <p>{ok ? tx('correct') : tx('incorrect')}</p>
          {!ok && challenge.mode === 'identify' && (
            <p>
              {tx('patternAnswer')}: {patternLabel(lang, challenge.answer)}
            </p>
          )}
          {!ok && challenge.violationRule && <p>{ruleLabel(lang, challenge.violationRule)}</p>}
          {ok && challenge.violationRule && <p>{ruleLabel(lang, challenge.violationRule)}</p>}
        </div>
      )}
    </div>
  )
}
