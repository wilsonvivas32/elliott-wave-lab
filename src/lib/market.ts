import type { Candle, ChartModel, Direction, PatternId, Pivot } from '../types'

function mulberry32(seed: number) {
  let t = seed >>> 0
  return () => {
    t += 0x6d2b79f5
    let r = Math.imul(t ^ (t >>> 15), 1 | t)
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r)
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

export function candlesFromPivots(
  prices: number[],
  opts?: { bars?: number; seed?: number; barsPerLeg?: number[]; bounce?: boolean },
): { candles: Candle[]; pivotIndex: number[] } {
  const defaultBars = opts?.bars ?? 7
  const rand = mulberry32(opts?.seed ?? 11)
  const candles: Candle[] = []
  const pivotIndex: number[] = []

  const first = prices[0]
  candles.push({ o: first, h: first * 1.001, l: first * 0.999, c: first })
  pivotIndex.push(0)

  for (let p = 1; p < prices.length; p++) {
    const start = prices[p - 1]
    const end = prices[p]
    const bars = opts?.barsPerLeg?.[p - 1] ?? defaultBars
    const span = Math.abs(end - start) || start * 0.002
    for (let b = 1; b <= bars; b++) {
      const t = b / bars
      const ease = t * t * (3 - 2 * t)
      const target = start + (end - start) * ease
      const prev = candles[candles.length - 1].c
      const noise = b === bars ? 0 : (rand() - 0.5) * span * 0.12
      const bounce = opts?.bounce && b === Math.max(2, Math.floor(bars * 0.45)) ? -(end - start) * 0.28 : 0
      const close = b === bars ? end : target + noise + bounce
      const open = prev
      const wick = span * (0.03 + rand() * 0.05)
      const high = Math.max(open, close) + wick
      const low = Math.min(open, close) - wick
      candles.push({ o: open, h: high, l: low, c: close })
    }
    const last = candles[candles.length - 1]
    if (end >= start) {
      last.h = Math.max(last.h, end)
      last.c = end
      last.l = Math.min(last.l, last.o, last.c)
    } else {
      last.l = Math.min(last.l, end)
      last.c = end
      last.h = Math.max(last.h, last.o, last.c)
    }
    pivotIndex.push(candles.length - 1)
  }

  return { candles, pivotIndex }
}

export function pivotsFromPrices(
  prices: number[],
  pivotIndex: number[],
  direction: Direction,
): Pivot[] {
  return prices.map((price, i) => {
    const rising = i === 0 ? direction === 'bear' : price > prices[i - 1]
    return {
      index: pivotIndex[i],
      price,
      kind: rising ? 'high' : 'low',
    }
  })
}

export function buildChart(
  prices: number[],
  labels: string[],
  direction: Direction,
  pattern: PatternId,
  seed = 21,
  bars = 7,
  barsPerLeg?: number[],
  bounce = false,
): ChartModel {
  const { candles, pivotIndex } = candlesFromPivots(prices, { seed, bars, barsPerLeg, bounce })
  return {
    candles,
    pivots: pivotsFromPrices(prices, pivotIndex, direction),
    labels,
    direction,
    pattern,
  }
}

export function rsi(closes: number[], period = 13): Array<number | null> {
  const out: Array<number | null> = Array(closes.length).fill(null)
  if (closes.length <= period) return out
  let gain = 0
  let loss = 0
  for (let i = 1; i <= period; i++) {
    const d = closes[i] - closes[i - 1]
    if (d >= 0) gain += d
    else loss -= d
  }
  let avgGain = gain / period
  let avgLoss = loss / period
  const rs0 = avgLoss === 0 ? 100 : avgGain / avgLoss
  out[period] = 100 - 100 / (1 + rs0)
  for (let i = period + 1; i < closes.length; i++) {
    const d = closes[i] - closes[i - 1]
    const g = d > 0 ? d : 0
    const l = d < 0 ? -d : 0
    avgGain = (avgGain * (period - 1) + g) / period
    avgLoss = (avgLoss * (period - 1) + l) / period
    const rs = avgLoss === 0 ? 100 : avgGain / avgLoss
    out[i] = 100 - 100 / (1 + rs)
  }
  return out
}

export function retrace(start: number, end: number, ratio: number) {
  return end - (end - start) * ratio
}

export function extend(start: number, end: number, from: number, ratio: number) {
  return from + (end - start) * ratio
}

export function inverseExtend(waveStart: number, waveEnd: number, ratio: number) {
  const len = waveEnd - waveStart
  return waveEnd + len * (ratio - 1) * Math.sign(len || 1) * -1 + len * ratio
}

export function projectInverse(from: number, waveLen: number, ratio: number) {
  return from + waveLen * ratio
}

export function clamp(n: number, a: number, b: number) {
  return Math.max(a, Math.min(b, n))
}

export function nearestPivot(pivots: Pivot[], index: number, maxDist = 2): Pivot | null {
  let best: Pivot | null = null
  let dist = Infinity
  for (const p of pivots) {
    const d = Math.abs(p.index - index)
    if (d < dist) {
      dist = d
      best = p
    }
  }
  return best && dist <= maxDist ? best : best
}

export function formatPrice(n: number) {
  if (n >= 100) return n.toFixed(2)
  if (n >= 10) return n.toFixed(3)
  return n.toFixed(4)
}
