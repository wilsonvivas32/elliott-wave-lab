import { useEffect, useMemo, useRef, useState } from 'react'
import { Chart } from '../components/Chart'
import { extend, retrace } from '../lib/market'
import { useI18n } from '../i18n/I18nContext'
import type { TradeChallenge, TradeMode } from '../types'

type Props = {
  challenge: TradeChallenge
  onDone: (correct: boolean, stars: number) => void
}

type Place = 'entry' | 'stop' | 'tp'

function dnaLevels(challenge: TradeChallenge, mode: TradeMode) {
  const p = challenge.chart.pivots.map((x) => x.price)
  const dir = challenge.chart.direction
  if (challenge.setup === 'wave3') {
    const start = p[0]
    const w1 = p[1]
    const w2 = p[2]
    const entries = mode === 'conservative' ? [retrace(start, w1, 0.5)] : [retrace(start, w1, 0.5), retrace(start, w1, 0.618)]
    return {
      entries,
      stop: start,
      tps: [extend(start, w1, w2, 1), extend(start, w1, w2, 1.618)],
      dir,
    }
  }
  if (challenge.setup === 'wave5' || challenge.setup === 'wave5ext') {
    const w2 = p[2]
    const w3 = p[3]
    const w4 = p[4]
    const entries =
      mode === 'aggressive' || challenge.setup === 'wave5ext'
        ? [retrace(w2, w3, 0.236), retrace(w2, w3, 0.382)]
        : [retrace(w2, w3, 0.382)]
    const wave4Len = w4 - w3
    const tps =
      mode === 'aggressive'
        ? [w4 + wave4Len * -1.236, w4 + wave4Len * -1.618]
        : [w4 + wave4Len * -1.618]
    return { entries, stop: retrace(w2, w3, 0.5), tps, dir }
  }
  const start = p[0]
  const a = p[1]
  const b = p[2]
  const entries = mode === 'conservative' ? [retrace(start, a, 0.5)] : [retrace(start, a, 0.5), retrace(start, a, 0.618)]
  return { entries, stop: start, tps: [extend(start, a, b, 1)], dir }
}

function closeEnough(a: number, b: number, span: number) {
  return Math.abs(a - b) <= Math.max(span * 0.08, 0.0015)
}

export function TradeSimulator({ challenge, onDone }: Props) {
  const { tx } = useI18n()
  const [mode, setMode] = useState<TradeMode | null>(null)
  const [place, setPlace] = useState<Place>('entry')
  const [entry, setEntry] = useState<number>()
  const [stop, setStop] = useState<number>()
  const [tp, setTp] = useState<number>()
  const [hint, setHint] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [step, setStep] = useState(0)
  const [result, setResult] = useState<string | null>(null)
  const [ok, setOk] = useState<boolean | null>(null)
  const settled = useRef(false)
  const filled = useRef(false)

  const candles = useMemo(
    () => [...challenge.chart.candles, ...challenge.future.slice(0, step)],
    [challenge, step],
  )

  const plan = mode ? dnaLevels(challenge, mode) : null
  const minRr = mode === 'aggressive' ? 2 : 3

  const isLong = challenge.chart.direction === 'bull'

  const finish = (outcome: string) => {
    if (settled.current || !mode || entry == null || stop == null || tp == null || !plan) return
    settled.current = true
    const risk = Math.abs(entry - stop)
    const reward = Math.abs(tp - entry)
    const rr = risk === 0 ? 0 : reward / risk
    const span = Math.abs(challenge.chart.pivots[1].price - challenge.chart.pivots[0].price)
    const entryOk = plan.entries.some((e) => closeEnough(entry, e, span))
    const stopOk = closeEnough(stop, plan.stop, span)
    const tpOk = plan.tps.some((t) => closeEnough(tp, t, span))
    const adherence = [entryOk, stopOk, tpOk].filter(Boolean).length
    const rrOk = rr + 1e-6 >= minRr
    const win = outcome === 'hitTp'
    const passed = adherence >= 2
    setPlaying(false)
    setOk(passed)
    setResult(outcome)
    onDone(passed, passed ? (adherence === 3 && win && rrOk ? 3 : 2) : 0)
  }

  useEffect(() => {
    if (!playing || entry == null || stop == null || tp == null) return
    if (step > 0) {
      const last = challenge.future[step - 1]
      if (last) {
        if (!filled.current) filled.current = isLong ? last.l <= entry : last.h >= entry
        if (filled.current) {
          if (isLong) {
            if (last.l <= stop) {
              finish('hitSl')
              return
            }
            if (last.h >= tp) {
              finish('hitTp')
              return
            }
          } else if (last.h >= stop) {
            finish('hitSl')
            return
          } else if (last.l <= tp) {
            finish('hitTp')
            return
          }
        }
      }
    }
    if (step >= challenge.future.length) {
      finish(filled.current ? 'tradeOpen' : 'noFill')
      return
    }
    const id = window.setTimeout(() => setStep((s) => s + 1), 180)
    return () => window.clearTimeout(id)
  }, [playing, step, challenge.future.length])

  const startPlay = () => {
    if (!mode) return
    if (entry == null || stop == null || tp == null) return
    const valid = isLong ? stop < entry && tp > entry : stop > entry && tp < entry
    if (!valid) {
      setResult('invalid')
      return
    }
    settled.current = false
    const setupLast = challenge.chart.candles[challenge.chart.candles.length - 1]
    filled.current = setupLast ? (isLong ? setupLast.l <= entry : setupLast.h >= entry) : false
    setStep(0)
    setResult(null)
    setOk(null)
    setPlaying(true)
  }

  const setupKey =
    challenge.setup === 'wave3'
      ? mode === 'aggressive'
        ? 'aggWave3'
        : 'consWave3'
      : challenge.setup === 'waveC'
        ? mode === 'aggressive'
          ? 'aggWaveC'
          : 'consWaveC'
        : mode === 'aggressive'
          ? 'aggWave5'
          : 'consWave5'

  return (
    <div className="play-panel">
      <p className="help">{tx('tradeHelp')}</p>
      <div className="row">
        <button type="button" className={mode === 'conservative' ? 'choice active' : 'choice'} onClick={() => setMode('conservative')} data-testid="mode-conservative">
          {tx('conservative')}
        </button>
        <button type="button" className={mode === 'aggressive' ? 'choice active' : 'choice'} onClick={() => setMode('aggressive')} data-testid="mode-aggressive">
          {tx('aggressive')}
        </button>
        <span className="muted">
          {tx('largerTrend')}: {challenge.largerTrend === 'bull' ? tx('bullish') : tx('bearish')}
        </span>
      </div>
      {mode && <p className="hint">{tx(setupKey)}</p>}
      <Chart
        candles={candles}
        pivots={challenge.chart.pivots.filter((p) => p.index < candles.length)}
        markers={challenge.chart.pivots
          .filter((p) => p.index < candles.length)
          .map((p, i) => ({ index: p.index, label: challenge.chart.labels[i] ?? '', tone: 'amber' as const }))}
        clickable={!playing}
        onCandleClick={(_i, price) => {
          if (playing) return
          const choices =
            place === 'entry' ? plan?.entries ?? [] : place === 'stop' ? (plan ? [plan.stop] : []) : plan?.tps ?? []
          const nearest =
            choices.length === 0
              ? price
              : choices.reduce((best, n) => (Math.abs(n - price) < Math.abs(best - price) ? n : best), choices[0])
          const span = Math.abs((challenge.chart.pivots[1]?.price ?? price) - (challenge.chart.pivots[0]?.price ?? price))
          const snapped = Math.abs(nearest - price) <= Math.max(span * 0.18, 0.004) ? nearest : price
          if (place === 'entry') {
            setEntry(snapped)
            setPlace('stop')
          } else if (place === 'stop') {
            setStop(snapped)
            setPlace('tp')
          } else {
            setTp(snapped)
            setPlace('entry')
          }
        }}
        trade={{ entry, stop, tp }}
        fibs={
          plan
            ? [
                ...plan.entries.map((price, i) => ({
                  id: `e${i}`,
                  price,
                  label: tx('entry'),
                  active: entry != null && Math.abs(entry - price) < 0.002,
                })),
                { id: 'sl', price: plan.stop, label: tx('stop'), active: stop != null && Math.abs(stop - plan.stop) < 0.002 },
                ...plan.tps.map((price, i) => ({
                  id: `t${i}`,
                  price,
                  label: tx('takeProfit'),
                  active: tp != null && Math.abs(tp - price) < 0.002,
                })),
              ]
            : []
        }
      />
      <div className="row">
        <button type="button" className={place === 'entry' ? 'choice active' : 'choice'} onClick={() => setPlace('entry')}>
          {tx('entry')} {entry != null ? entry.toFixed(4) : ''}
        </button>
        <button type="button" className={place === 'stop' ? 'choice active' : 'choice'} onClick={() => setPlace('stop')}>
          {tx('stop')} {stop != null ? stop.toFixed(4) : ''}
        </button>
        <button type="button" className={place === 'tp' ? 'choice active' : 'choice'} onClick={() => setPlace('tp')}>
          {tx('takeProfit')} {tp != null ? tp.toFixed(4) : ''}
        </button>
      </div>
      <p className="muted">
        {tx('placeLevel')}: {place === 'entry' ? tx('entry') : place === 'stop' ? tx('stop') : tx('takeProfit')}
      </p>
      <div className="row">
        <button type="button" className="ghost" onClick={() => setHint((h) => !h)}>
          {hint ? tx('hideHint') : tx('hint')}
        </button>
        <button type="button" className="primary" onClick={startPlay} disabled={playing} data-testid="play-trade">
          {playing ? tx('stepping') : tx('playTrade')}
        </button>
      </div>
      {hint && <p className="hint">{tx(challenge.hintKey as 'hintTrade')}</p>}
      {!mode && <p className="muted">{tx('pickModeFirst')}</p>}
      {result && (
        <div className={`feedback ${ok ? 'good' : 'bad'}`} data-testid="feedback">
          <p>
            {tx('outcome')}:{' '}
            {result === 'hitTp'
              ? tx('hitTp')
              : result === 'hitSl'
                ? tx('hitSl')
                : result === 'invalid'
                  ? tx('invalidStops')
                  : result === 'tradeOpen'
                    ? tx('tradeOpen')
                    : tx('noFill')}
          </p>
          {entry != null && stop != null && tp != null && (
            <p>
              {tx('rr')}: 1:{(Math.abs(tp - entry) / Math.max(Math.abs(entry - stop), 1e-9)).toFixed(2)}
            </p>
          )}
          <p>{ok ? tx('feedbackGoodTrade') : tx('feedbackLooseTrade')}</p>
          {entry != null && stop != null && tp != null && Math.abs(tp - entry) / Math.max(Math.abs(entry - stop), 1e-9) < minRr && (
            <p>{tx('feedbackBadRr')}</p>
          )}
          <p>{mode === 'aggressive' ? tx('minRrAgg') : tx('minRrCons')}</p>
        </div>
      )}
    </div>
  )
}
