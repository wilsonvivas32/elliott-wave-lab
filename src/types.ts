export type Lang = 'en' | 'es' | 'fr' | 'pt'

export type Candle = {
  o: number
  h: number
  l: number
  c: number
}

export type Pivot = {
  index: number
  price: number
  kind: 'high' | 'low'
}

export type Mechanic = 'labeler' | 'hunter' | 'fibRsi' | 'trade'

export type PatternId =
  | 'impulse'
  | 'extended'
  | 'leadingDiagonal'
  | 'endingDiagonal'
  | 'zigzag'
  | 'regularFlat'
  | 'expandedFlat'
  | 'runningFlat'
  | 'contractingTriangle'
  | 'barrierTriangle'
  | 'runningTriangle'
  | 'expandingTriangle'
  | 'doubleThree'
  | 'tripleThree'
  | 'motive'
  | 'corrective'

export type RuleId =
  | 'wave2Start'
  | 'wave3Shortest'
  | 'wave4Overlap'
  | 'wave4Start2'
  | 'ldOverlap'
  | 'edOverlap'
  | 'zzB'
  | 'zzC'
  | 'flatB90'
  | 'flatC'
  | 'expB'
  | 'runC'
  | 'triContract'
  | 'triRunB'
  | 'triExpand'
  | 'wxyX'
  | 'wxyY'
  | 'tripleZ'

export type Direction = 'bull' | 'bear'

export type ChartModel = {
  candles: Candle[]
  pivots: Pivot[]
  labels: string[]
  direction: Direction
  pattern: PatternId
}

export type LabelerChallenge = {
  mechanic: 'labeler'
  id: string
  chart: ChartModel
  expectedLabels: string[]
  hintKey: string
}

export type HunterChallenge = {
  mechanic: 'hunter'
  id: string
  chart: ChartModel
  mode: 'identify' | 'violation'
  options: PatternId[]
  answer: PatternId
  violationWave?: string
  violationRule?: RuleId
  hintKey: string
}

export type FibZone = {
  id: string
  price: number
  ratio: string
  kind: 'retracement' | 'extension'
}

export type FibRsiChallenge = {
  mechanic: 'fibRsi'
  id: string
  chart: ChartModel
  task: 'fib' | 'divergence' | 'both'
  zones: FibZone[]
  correctZoneId?: string
  divergence?: {
    priceA: number
    priceB: number
    rsiA: number
    rsiB: number
  }
  hintKey: string
  explainKey: string
}

export type TradeSetupId = 'wave3' | 'wave5' | 'wave5ext' | 'waveC'

export type TradeChallenge = {
  mechanic: 'trade'
  id: string
  chart: ChartModel
  future: Candle[]
  setup: TradeSetupId
  largerTrend: Direction
  hintKey: string
}

export type Challenge = LabelerChallenge | HunterChallenge | FibRsiChallenge | TradeChallenge

export type LevelDef = {
  id: string
  chapterId: string
  titleKey: string
  challenge: Challenge
}

export type ChapterDef = {
  id: string
  index: number
  titleKey: string
  lessonKeys: string[]
  visual: PatternId | 'cycle'
  levels: LevelDef[]
}

export type LevelResult = {
  stars: number
  bestScore: number
  attempts: number
  completed: boolean
}

export type ProgressState = {
  xp: number
  streak: number
  bestStreak: number
  accuracyCorrect: number
  accuracyTotal: number
  levels: Record<string, LevelResult>
  badges: string[]
  lastPlayed?: string
}

export type TradeMode = 'conservative' | 'aggressive'
