import { buildChart, candlesFromPivots, extend, retrace, rsi } from '../lib/market'
import type {
  ChartModel,
  FibRsiChallenge,
  FibZone,
  HunterChallenge,
  LabelerChallenge,
  PatternId,
  TradeChallenge,
} from '../types'

const impulseBull = [1.1, 1.128, 1.114, 1.162, 1.146, 1.171]
const impulseBear = [1.172, 1.144, 1.158, 1.11, 1.126, 1.098]
const motiveCycle = [1.08, 1.102, 1.092, 1.13, 1.118, 1.142, 1.128, 1.136, 1.12]
const zigzagBullCorr = [1.16, 1.132, 1.146, 1.118]
const leadingBull = [1.09, 1.118, 1.102, 1.128, 1.11, 1.136]
const endingBull = [1.14, 1.158, 1.148, 1.166, 1.154, 1.172]
const regularFlat = [1.15, 1.128, 1.148, 1.118]
const expandedFlat = [1.15, 1.13, 1.158, 1.116]
const runningFlat = [1.15, 1.128, 1.156, 1.134]
const triangle = [1.12, 1.148, 1.128, 1.144, 1.132, 1.141]
const doubleThree = [1.1, 1.118, 1.11, 1.126, 1.116, 1.132, 1.122, 1.138]
const tripleThree = [1.1, 1.116, 1.108, 1.122, 1.112, 1.128, 1.118, 1.134, 1.124, 1.14]
const extended = [1.1, 1.118, 1.11, 1.124, 1.116, 1.138, 1.128, 1.15, 1.14, 1.158]
const wave2Break = [1.1, 1.13, 1.094, 1.15, 1.136, 1.16]
const wave3Short = [1.1, 1.14, 1.124, 1.136, 1.128, 1.158]
const wave4Overlap = [1.1, 1.13, 1.116, 1.155, 1.122, 1.162]
const zzCFail = [1.16, 1.132, 1.146, 1.138]

function chart(
  prices: number[],
  labels: string[],
  direction: 'bull' | 'bear',
  pattern: PatternId,
  seed: number,
  bars = 7,
  barsPerLeg?: number[],
  bounce = false,
): ChartModel {
  return buildChart(prices, labels, direction, pattern, seed, bars, barsPerLeg, bounce)
}

export const charts = {
  impulseBull: chart(impulseBull, ['0', '1', '2', '3', '4', '5'], 'bull', 'impulse', 3),
  impulseBear: chart(impulseBear, ['0', '1', '2', '3', '4', '5'], 'bear', 'impulse', 5),
  cycle: chart(motiveCycle, ['0', '1', '2', '3', '4', '5', 'A', 'B', 'C'], 'bull', 'motive', 7, 6),
  zigzag: chart(zigzagBullCorr, ['0', 'A', 'B', 'C'], 'bear', 'zigzag', 9),
  leading: chart(leadingBull, ['0', '1', '2', '3', '4', '5'], 'bull', 'leadingDiagonal', 11),
  ending: chart(endingBull, ['0', '1', '2', '3', '4', '5'], 'bull', 'endingDiagonal', 13, 6),
  regularFlat: chart(regularFlat, ['0', 'A', 'B', 'C'], 'bear', 'regularFlat', 15),
  expandedFlat: chart(expandedFlat, ['0', 'A', 'B', 'C'], 'bear', 'expandedFlat', 17),
  runningFlat: chart(runningFlat, ['0', 'A', 'B', 'C'], 'bear', 'runningFlat', 19),
  triangle: chart(triangle, ['0', 'A', 'B', 'C', 'D', 'E'], 'bull', 'contractingTriangle', 21, 6),
  doubleThree: chart(doubleThree, ['0', '·', '·', 'W', 'X', '·', '·', 'Y'], 'bull', 'doubleThree', 23, 5),
  tripleThree: chart(tripleThree, ['0', '·', '·', 'W', 'X', '·', 'Y', 'X2', '·', 'Z'], 'bull', 'tripleThree', 25, 5),
  extended: chart(extended, ['0', '1', '2', 'i', 'ii', 'iii', 'iv', 'v', '4', '5'], 'bull', 'extended', 27, 5),
  wave2Break: chart(wave2Break, ['0', '1', '2', '3', '4', '5'], 'bull', 'impulse', 29),
  wave3Short: chart(wave3Short, ['0', '1', '2', '3', '4', '5'], 'bull', 'impulse', 31),
  wave4Overlap: chart(wave4Overlap, ['0', '1', '2', '3', '4', '5'], 'bull', 'impulse', 33),
  zzCFail: chart(zzCFail, ['0', 'A', 'B', 'C'], 'bear', 'zigzag', 35),
}

function zonesForWave2(): FibZone[] {
  const s = impulseBull[0]
  const e = impulseBull[1]
  return [
    { id: '236', price: retrace(s, e, 0.236), ratio: '23.6%', kind: 'retracement' },
    { id: '382', price: retrace(s, e, 0.382), ratio: '38.2%', kind: 'retracement' },
    { id: '500', price: retrace(s, e, 0.5), ratio: '50%', kind: 'retracement' },
    { id: '618', price: retrace(s, e, 0.618), ratio: '61.8%', kind: 'retracement' },
    { id: '786', price: retrace(s, e, 0.786), ratio: '78.6%', kind: 'retracement' },
  ]
}

function zonesForWave3(): FibZone[] {
  const s = impulseBull[0]
  const e = impulseBull[1]
  const from = impulseBull[2]
  return [
    { id: '100', price: extend(s, e, from, 1), ratio: '100%', kind: 'extension' },
    { id: '1236', price: extend(s, e, from, 1.236), ratio: '123.6%', kind: 'extension' },
    { id: '1618', price: extend(s, e, from, 1.618), ratio: '161.8%', kind: 'extension' },
    { id: '200', price: extend(s, e, from, 2), ratio: '200%', kind: 'extension' },
  ]
}

function zonesForWave4(): FibZone[] {
  const s = impulseBull[2]
  const e = impulseBull[3]
  return [
    { id: '236', price: retrace(s, e, 0.236), ratio: '23.6%', kind: 'retracement' },
    { id: '382', price: retrace(s, e, 0.382), ratio: '38.2%', kind: 'retracement' },
    { id: '500', price: retrace(s, e, 0.5), ratio: '50%', kind: 'retracement' },
    { id: '618', price: retrace(s, e, 0.618), ratio: '61.8%', kind: 'retracement' },
  ]
}

function zonesForC(): FibZone[] {
  const s = zigzagBullCorr[0]
  const a = zigzagBullCorr[1]
  const b = zigzagBullCorr[2]
  return [
    { id: '100', price: extend(s, a, b, 1), ratio: '100%', kind: 'extension' },
    { id: '1236', price: extend(s, a, b, 1.236), ratio: '123.6%', kind: 'extension' },
    { id: '1618', price: extend(s, a, b, 1.618), ratio: '161.8%', kind: 'extension' },
  ]
}

function divergenceChart(): { chart: ChartModel; priceA: number; priceB: number; rsiA: number; rsiB: number } {
  const prices = [1.1, 1.126, 1.114, 1.158, 1.146, 1.166]
  const barsPerLeg = [6, 6, 6, 6, 14]
  const model = chart(prices, ['0', '1', '2', '3', '4', '5'], 'bull', 'impulse', 41, 6, barsPerLeg, true)
  const values = rsi(model.candles.map((c) => c.c), 13)
  const i3 = model.pivots[3].index
  const i5 = model.pivots[5].index
  return {
    chart: model,
    priceA: i3,
    priceB: i5,
    rsiA: i3,
    rsiB: i5,
    // values used only to keep types honest
    ...(values ? {} : {}),
  }
}

const div = divergenceChart()
const zigzagRsi = chart(
  [1.168, 1.16, 1.132, 1.146, 1.122, 1.118],
  ['·', '0', 'A', 'B', '·', 'C'],
  'bear',
  'zigzag',
  91,
  10,
  [8, 12, 8, 10, 16],
  true,
)

function futureFrom(last: number, path: number[], seed: number) {
  return candlesFromPivots([last, ...path], { seed, bars: 6 }).candles.slice(1)
}

const tradeWave3 = chart([1.1, 1.13, 1.115], ['0', '1', '2'], 'bull', 'impulse', 51, 8)
const tradeWave3Bear = chart([1.17, 1.14, 1.155], ['0', '1', '2'], 'bear', 'impulse', 53, 8)
const tradeWave5 = chart(impulseBull.slice(0, 5), ['0', '1', '2', '3', '4'], 'bull', 'impulse', 55, 7)
const tradeWaveC = chart([1.16, 1.132, 1.146], ['0', 'A', 'B'], 'bear', 'zigzag', 57, 8)

export const labelers: Record<string, LabelerChallenge> = {
  cycleMotive: {
    mechanic: 'labeler',
    id: 'cycleMotive',
    chart: chart(impulseBull, ['0', '1', '2', '3', '4', '5'], 'bull', 'motive', 61),
    expectedLabels: ['0', '1', '2', '3', '4', '5'],
    hintKey: 'hintCycle',
  },
  cycleCorr: {
    mechanic: 'labeler',
    id: 'cycleCorr',
    chart: charts.zigzag,
    expectedLabels: ['0', 'A', 'B', 'C'],
    hintKey: 'hintCycle',
  },
  impulseBull: {
    mechanic: 'labeler',
    id: 'impulseBull',
    chart: charts.impulseBull,
    expectedLabels: ['0', '1', '2', '3', '4', '5'],
    hintKey: 'hintImpulse',
  },
  impulseBear: {
    mechanic: 'labeler',
    id: 'impulseBear',
    chart: charts.impulseBear,
    expectedLabels: ['0', '1', '2', '3', '4', '5'],
    hintKey: 'hintImpulse',
  },
  leading: {
    mechanic: 'labeler',
    id: 'leading',
    chart: charts.leading,
    expectedLabels: ['0', '1', '2', '3', '4', '5'],
    hintKey: 'hintDiag',
  },
  ending: {
    mechanic: 'labeler',
    id: 'ending',
    chart: charts.ending,
    expectedLabels: ['0', '1', '2', '3', '4', '5'],
    hintKey: 'hintDiag',
  },
  zigzag: {
    mechanic: 'labeler',
    id: 'zigzag',
    chart: charts.zigzag,
    expectedLabels: ['0', 'A', 'B', 'C'],
    hintKey: 'hintCorr',
  },
  wxy: {
    mechanic: 'labeler',
    id: 'wxy',
    chart: chart(doubleThree, ['0', '1', '2', 'W', 'X', '3', '4', 'Y'], 'bull', 'doubleThree', 63, 5),
    expectedLabels: ['0', '1', '2', 'W', 'X', '3', '4', 'Y'],
    hintKey: 'hintTri',
  },
}

export const hunters: Record<string, HunterChallenge> = {
  motiveVs: {
    mechanic: 'hunter',
    id: 'motiveVs',
    chart: charts.impulseBull,
    mode: 'identify',
    options: ['motive', 'corrective', 'zigzag', 'regularFlat'],
    answer: 'motive',
    hintKey: 'hintCycle',
  },
  fractal: {
    mechanic: 'hunter',
    id: 'fractal',
    chart: charts.extended,
    mode: 'identify',
    options: ['extended', 'impulse', 'endingDiagonal', 'tripleThree'],
    answer: 'extended',
    hintKey: 'hintImpulse',
  },
  w2break: {
    mechanic: 'hunter',
    id: 'w2break',
    chart: charts.wave2Break,
    mode: 'violation',
    options: ['impulse'],
    answer: 'impulse',
    violationWave: '2',
    violationRule: 'wave2Start',
    hintKey: 'hintImpulse',
  },
  w3short: {
    mechanic: 'hunter',
    id: 'w3short',
    chart: charts.wave3Short,
    mode: 'violation',
    options: ['impulse'],
    answer: 'impulse',
    violationWave: '3',
    violationRule: 'wave3Shortest',
    hintKey: 'hintImpulse',
  },
  w4overlap: {
    mechanic: 'hunter',
    id: 'w4overlap',
    chart: charts.wave4Overlap,
    mode: 'violation',
    options: ['impulse'],
    answer: 'impulse',
    violationWave: '4',
    violationRule: 'wave4Overlap',
    hintKey: 'hintImpulse',
  },
  extendedId: {
    mechanic: 'hunter',
    id: 'extendedId',
    chart: charts.extended,
    mode: 'identify',
    options: ['extended', 'impulse', 'leadingDiagonal', 'tripleThree'],
    answer: 'extended',
    hintKey: 'hintImpulse',
  },
  leadingId: {
    mechanic: 'hunter',
    id: 'leadingId',
    chart: charts.leading,
    mode: 'identify',
    options: ['leadingDiagonal', 'impulse', 'endingDiagonal', 'zigzag'],
    answer: 'leadingDiagonal',
    hintKey: 'hintDiag',
  },
  endingId: {
    mechanic: 'hunter',
    id: 'endingId',
    chart: charts.ending,
    mode: 'identify',
    options: ['endingDiagonal', 'impulse', 'leadingDiagonal', 'contractingTriangle'],
    answer: 'endingDiagonal',
    hintKey: 'hintDiag',
  },
  regularId: {
    mechanic: 'hunter',
    id: 'regularId',
    chart: charts.regularFlat,
    mode: 'identify',
    options: ['regularFlat', 'zigzag', 'expandedFlat', 'runningFlat'],
    answer: 'regularFlat',
    hintKey: 'hintCorr',
  },
  expandedId: {
    mechanic: 'hunter',
    id: 'expandedId',
    chart: charts.expandedFlat,
    mode: 'identify',
    options: ['expandedFlat', 'regularFlat', 'runningFlat', 'zigzag'],
    answer: 'expandedFlat',
    hintKey: 'hintCorr',
  },
  runningId: {
    mechanic: 'hunter',
    id: 'runningId',
    chart: charts.runningFlat,
    mode: 'identify',
    options: ['runningFlat', 'expandedFlat', 'regularFlat', 'zigzag'],
    answer: 'runningFlat',
    hintKey: 'hintCorr',
  },
  zzFail: {
    mechanic: 'hunter',
    id: 'zzFail',
    chart: charts.zzCFail,
    mode: 'violation',
    options: ['zigzag'],
    answer: 'zigzag',
    violationWave: 'C',
    violationRule: 'zzC',
    hintKey: 'hintCorr',
  },
  triangleId: {
    mechanic: 'hunter',
    id: 'triangleId',
    chart: charts.triangle,
    mode: 'identify',
    options: ['contractingTriangle', 'expandingTriangle', 'endingDiagonal', 'tripleThree'],
    answer: 'contractingTriangle',
    hintKey: 'hintTri',
  },
  tripleId: {
    mechanic: 'hunter',
    id: 'tripleId',
    chart: charts.tripleThree,
    mode: 'identify',
    options: ['tripleThree', 'doubleThree', 'endingDiagonal', 'contractingTriangle'],
    answer: 'tripleThree',
    hintKey: 'hintTri',
  },
  alternation: {
    mechanic: 'hunter',
    id: 'alternation',
    chart: charts.regularFlat,
    mode: 'identify',
    options: ['regularFlat', 'zigzag', 'impulse', 'doubleThree'],
    answer: 'regularFlat',
    hintKey: 'hintCorr',
  },
}

// fix motiveVs options type - triangle is not in PatternId wait it is not. I used 'triangle' incorrectly.
hunters.motiveVs.options = ['motive', 'corrective', 'zigzag', 'regularFlat']

export const fibs: Record<string, FibRsiChallenge> = {
  w2: {
    mechanic: 'fibRsi',
    id: 'w2',
    chart: chart(impulseBull.slice(0, 3), ['0', '1', '2'], 'bull', 'impulse', 71),
    task: 'fib',
    zones: zonesForWave2(),
    correctZoneId: '500',
    hintKey: 'hintFib',
    explainKey: 'explainFibW2',
  },
  w3: {
    mechanic: 'fibRsi',
    id: 'w3',
    chart: chart(impulseBull.slice(0, 4), ['0', '1', '2', '3'], 'bull', 'impulse', 73),
    task: 'fib',
    zones: zonesForWave3(),
    correctZoneId: '1618',
    hintKey: 'hintFib',
    explainKey: 'explainFibW3',
  },
  w4: {
    mechanic: 'fibRsi',
    id: 'w4',
    chart: chart(impulseBull.slice(0, 5), ['0', '1', '2', '3', '4'], 'bull', 'impulse', 75),
    task: 'fib',
    zones: zonesForWave4(),
    correctZoneId: '382',
    hintKey: 'hintFib',
    explainKey: 'explainFibW4',
  },
  rsi5: {
    mechanic: 'fibRsi',
    id: 'rsi5',
    chart: div.chart,
    task: 'divergence',
    zones: [],
    divergence: { priceA: div.priceA, priceB: div.priceB, rsiA: div.rsiA, rsiB: div.rsiB },
    hintKey: 'hintRsi',
    explainKey: 'explainDivBear',
  },
  cBoth: {
    mechanic: 'fibRsi',
    id: 'cBoth',
    chart: zigzagRsi,
    task: 'both',
    zones: zonesForC(),
    correctZoneId: '100',
    divergence: {
      priceA: zigzagRsi.pivots[2].index,
      priceB: zigzagRsi.pivots[5].index,
      rsiA: zigzagRsi.pivots[2].index,
      rsiB: zigzagRsi.pivots[5].index,
    },
    hintKey: 'hintRsi',
    explainKey: 'explainFibC',
  },
}

export const trades: Record<string, TradeChallenge> = {
  consW3: {
    mechanic: 'trade',
    id: 'consW3',
    chart: tradeWave3,
    future: futureFrom(1.115, [1.113, 1.13, 1.148, 1.166], 81),
    setup: 'wave3',
    largerTrend: 'bull',
    hintKey: 'hintTrade',
  },
  aggW3: {
    mechanic: 'trade',
    id: 'aggW3',
    chart: tradeWave3Bear,
    future: futureFrom(1.155, [1.156, 1.14, 1.122, 1.108], 83),
    setup: 'wave3',
    largerTrend: 'bear',
    hintKey: 'hintTrade',
  },
  consW5: {
    mechanic: 'trade',
    id: 'consW5',
    chart: tradeWave5,
    future: futureFrom(impulseBull[4], [1.142, 1.158, 1.176], 85),
    setup: 'wave5ext',
    largerTrend: 'bull',
    hintKey: 'hintTrade',
  },
  waveC: {
    mechanic: 'trade',
    id: 'waveC',
    chart: tradeWaveC,
    future: futureFrom(1.146, [1.145, 1.132, 1.118, 1.104], 87),
    setup: 'waveC',
    largerTrend: 'bear',
    hintKey: 'hintTrade',
  },
}

export const allChallenges = [
  ...Object.values(labelers),
  ...Object.values(hunters),
  ...Object.values(fibs),
  ...Object.values(trades),
]
