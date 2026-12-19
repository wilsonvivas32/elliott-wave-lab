import { useMemo, useState } from 'react'
import { Chart, type ChartLine, type ChartMarker } from '../components/Chart'
import { diagonalRules, impulseRules, zigzagRules } from '../lib/elliott'
import { useI18n } from '../i18n/I18nContext'
import { ruleLabel } from '../i18n'
import type { LabelerChallenge } from '../types'

type Props = {
  challenge: LabelerChallenge
  onDone: (correct: boolean, stars: number) => void
}

export function WaveLabeler({ challenge, onDone }: Props) {
  const { tx, lang } = useI18n()
  const [picked, setPicked] = useState<number[]>([])
  const [hint, setHint] = useState(false)
  const [feedback, setFeedback] = useState<string[] | null>(null)
  const [ok, setOk] = useState<boolean | null>(null)
  const [tries, setTries] = useState(0)

  const labels = challenge.expectedLabels
  const markers: ChartMarker[] = picked.map((idx, i) => ({
    index: idx,
    label: labels[i] ?? String(i),
    tone: 'amber',
  }))
  const lines: ChartLine[] = picked.slice(1).map((idx, i) => ({
    from: picked[i],
    to: idx,
    tone: 'cyan',
  }))

  const nearest = (index: number) => {
    let best = challenge.chart.pivots[0]
    let dist = Infinity
    for (const p of challenge.chart.pivots) {
      const d = Math.abs(p.index - index)
      if (d < dist) {
        dist = d
        best = p
      }
    }
    return best
  }

  const onClick = (index: number) => {
    if (ok) return
    const pivot = nearest(index)
    if (!pivot) return
    if (picked.includes(pivot.index)) return
    if (picked.length >= labels.length) return
    setPicked((p) => [...p, pivot.index])
    setFeedback(null)
  }

  const submit = () => {
    if (picked.length !== labels.length) {
      setFeedback([tx('needLabels')])
      setOk(false)
      return
    }
    const expectedIdx = challenge.chart.pivots.map((p) => p.index)
    const match = picked.every((idx, i) => idx === expectedIdx[i])
    const points = picked.map((idx, i) => {
      const piv = challenge.chart.pivots.find((p) => p.index === idx)
      return { label: labels[i], price: piv?.price ?? 0 }
    })
    const notes: string[] = []
    const pattern = challenge.chart.pattern
    if (pattern === 'impulse' || pattern === 'motive' || pattern === 'extended') {
      for (const r of impulseRules(points, challenge.chart.direction)) notes.push(ruleLabel(lang, r))
    } else if (pattern === 'leadingDiagonal') {
      for (const r of diagonalRules(points, challenge.chart.direction, 'leading')) notes.push(ruleLabel(lang, r))
    } else if (pattern === 'endingDiagonal') {
      for (const r of diagonalRules(points, challenge.chart.direction, 'ending')) notes.push(ruleLabel(lang, r))
    } else if (pattern === 'zigzag') {
      for (const r of zigzagRules(points, challenge.chart.direction)) notes.push(ruleLabel(lang, r))
    }
    const correct = match && notes.length === 0
    const nextTries = tries + 1
    setTries(nextTries)
    setOk(correct)
    if (correct) {
      setFeedback([tx('correct')])
      const stars = nextTries === 1 ? 3 : nextTries === 2 ? 2 : 1
      onDone(true, stars)
    } else {
      setFeedback(notes.length ? notes : [tx('whyWrong'), `${tx('expectedCount')}: ${labels.join(' · ')}`])
      onDone(false, 0)
    }
  }

  const shownPivots = useMemo(() => challenge.chart.pivots, [challenge])

  return (
    <div className="play-panel">
      <p className="help">{tx('labelerHelp')}</p>
      <Chart
        candles={challenge.chart.candles}
        pivots={shownPivots}
        markers={markers}
        lines={lines}
        clickable
        onCandleClick={onClick}
      />
      <div className="row">
        <span>
          {tx('clickPivots')}: {picked.length} {tx('of')} {labels.length}
        </span>
        <button type="button" className="ghost" onClick={() => setHint((h) => !h)}>
          {hint ? tx('hideHint') : tx('hint')}
        </button>
        <button type="button" className="ghost" onClick={() => { setPicked([]); setFeedback(null); setOk(null) }}>
          {tx('reset')}
        </button>
        <button type="button" className="primary" onClick={submit} data-testid="submit-labeler">
          {tx('submit')}
        </button>
      </div>
      {hint && <p className="hint">{tx(challenge.hintKey as 'hintCycle')}</p>}
      {feedback && (
        <div className={`feedback ${ok ? 'good' : 'bad'}`} data-testid="feedback">
          <p>{ok ? tx('correct') : tx('incorrect')}</p>
          {feedback.filter((f) => f !== tx('correct')).map((f) => (
            <p key={f}>{f}</p>
          ))}
        </div>
      )}
    </div>
  )
}
