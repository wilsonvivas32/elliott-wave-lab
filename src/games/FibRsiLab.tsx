import { useState } from 'react'
import { Chart } from '../components/Chart'
import { useI18n } from '../i18n/I18nContext'
import type { FibRsiChallenge } from '../types'

type Props = {
  challenge: FibRsiChallenge
  onDone: (correct: boolean, stars: number) => void
}

export function FibRsiLab({ challenge, onDone }: Props) {
  const { tx } = useI18n()
  const [zone, setZone] = useState<string | null>(null)
  const [pricePicks, setPricePicks] = useState<number[]>([])
  const [rsiPicks, setRsiPicks] = useState<number[]>([])
  const [hint, setHint] = useState(false)
  const [ok, setOk] = useState<boolean | null>(null)
  const [tries, setTries] = useState(0)

  const needFib = challenge.task === 'fib' || challenge.task === 'both'
  const needDiv = challenge.task === 'divergence' || challenge.task === 'both'

  const near = (a: number, b: number) => Math.abs(a - b) <= 3

  const submit = () => {
    let fibOk = true
    let divOk = true
    if (needFib) fibOk = zone === challenge.correctZoneId
    if (needDiv && challenge.divergence) {
      const d = challenge.divergence
      const prices = [...pricePicks].sort((a, b) => a - b)
      const rsis = [...rsiPicks].sort((a, b) => a - b)
      const wantP = [d.priceA, d.priceB].sort((a, b) => a - b)
      const wantR = [d.rsiA, d.rsiB].sort((a, b) => a - b)
      divOk =
        prices.length === 2 &&
        rsis.length === 2 &&
        near(prices[0], wantP[0]) &&
        near(prices[1], wantP[1]) &&
        near(rsis[0], wantR[0]) &&
        near(rsis[1], wantR[1])
    }
    const correct = fibOk && divOk
    const nextTries = tries + 1
    setTries(nextTries)
    setOk(correct)
    onDone(correct, correct ? (nextTries === 1 ? 3 : nextTries === 2 ? 2 : 1) : 0)
  }

  return (
    <div className="play-panel">
      <p className="help">{needDiv ? tx('rsiHelp') : tx('fibHelp')}</p>
      <Chart
        candles={challenge.chart.candles}
        pivots={challenge.chart.pivots}
        markers={challenge.chart.pivots.map((p, i) => ({
          index: p.index,
          label: challenge.chart.labels[i] ?? '',
          tone: pricePicks.includes(p.index) ? 'rose' : 'amber',
        }))}
        lines={challenge.chart.pivots.slice(1).map((p, i) => ({
          from: challenge.chart.pivots[i].index,
          to: p.index,
        }))}
        fibs={challenge.zones.map((z) => ({
          id: z.id,
          price: z.price,
          label: z.ratio,
          active: zone === z.id,
        }))}
        onFibClick={needFib ? setZone : undefined}
        showRsi={needDiv}
        rsiPicks={rsiPicks}
        onRsiClick={
          needDiv
            ? (i) => setRsiPicks((prev) => (prev.includes(i) || prev.length >= 2 ? prev : [...prev, i]))
            : undefined
        }
        clickable={needDiv}
        onCandleClick={
          needDiv
            ? (index) => {
                const piv = challenge.chart.pivots.reduce((best, p) =>
                  Math.abs(p.index - index) < Math.abs(best.index - index) ? p : best,
                )
                setPricePicks((prev) => (prev.includes(piv.index) || prev.length >= 2 ? prev : [...prev, piv.index]))
              }
            : undefined
        }
        rsiLabel={tx('rsiPanel')}
        height={needDiv ? 420 : 360}
      />
      {needFib && (
        <div className="choice-grid">
          {challenge.zones.map((z) => (
            <button
              key={z.id}
              type="button"
              className={zone === z.id ? 'choice active' : 'choice'}
              onClick={() => setZone(z.id)}
              data-testid={`zone-${z.id}`}
            >
              {z.ratio}
            </button>
          ))}
        </div>
      )}
      {needDiv && (
        <p className="muted">
          {tx('pricePeaks')}: {pricePicks.length}/2 · {tx('rsiPeaks')}: {rsiPicks.length}/2
        </p>
      )}
      <div className="row">
        <button type="button" className="ghost" onClick={() => setHint((h) => !h)}>
          {hint ? tx('hideHint') : tx('hint')}
        </button>
        <button
          type="button"
          className="ghost"
          onClick={() => {
            setZone(null)
            setPricePicks([])
            setRsiPicks([])
            setOk(null)
          }}
        >
          {tx('reset')}
        </button>
        <button type="button" className="primary" onClick={submit} data-testid="submit-fib">
          {tx('submit')}
        </button>
      </div>
      {hint && <p className="hint">{tx(challenge.hintKey as 'hintFib')}</p>}
      {ok != null && (
        <div className={`feedback ${ok ? 'good' : 'bad'}`} data-testid="feedback">
          <p>{ok ? tx('correct') : tx('incorrect')}</p>
          <p>{tx(challenge.explainKey as 'explainFibW2')}</p>
        </div>
      )}
    </div>
  )
}
