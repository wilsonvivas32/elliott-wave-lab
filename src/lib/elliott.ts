import type { Direction, RuleId } from '../types'

export type WavePoint = { label: string; price: number }

function len(a: number, b: number) {
  return Math.abs(b - a)
}

export function impulseRules(points: WavePoint[], direction: Direction): RuleId[] {
  const map = Object.fromEntries(points.map((p) => [p.label, p.price]))
  const start = points[0]?.price
  const w1 = map['1']
  const w2 = map['2']
  const w3 = map['3']
  const w4 = map['4']
  const w5 = map['5']
  const broken: RuleId[] = []
  if (start == null || w1 == null || w2 == null || w3 == null || w4 == null) return broken

  if (direction === 'bull' ? w2 <= start : w2 >= start) broken.push('wave2Start')

  if (w5 != null) {
    const l1 = len(start, w1)
    const l3 = len(w2, w3)
    const l5 = len(w4, w5)
    if (l3 < l1 && l3 < l5) broken.push('wave3Shortest')
  }

  if (direction === 'bull' ? w4 <= w1 : w4 >= w1) broken.push('wave4Overlap')
  return broken
}

export function diagonalRules(points: WavePoint[], direction: Direction, kind: 'leading' | 'ending'): RuleId[] {
  const map = Object.fromEntries(points.map((p) => [p.label, p.price]))
  const start = points[0]?.price
  const w1 = map['1']
  const w2 = map['2']
  const w3 = map['3']
  const w4 = map['4']
  const w5 = map['5']
  const broken: RuleId[] = []
  if (start == null || w1 == null || w2 == null || w3 == null || w4 == null) return broken
  if (direction === 'bull' ? w2 <= start : w2 >= start) broken.push('wave2Start')
  if (w5 != null) {
    const l1 = len(start, w1)
    const l3 = len(w2, w3)
    const l5 = len(w4, w5)
    if (l3 < l1 && l3 < l5) broken.push('wave3Shortest')
  }
  const overlapped = direction === 'bull' ? w4 < w1 : w4 > w1
  if (!overlapped) broken.push(kind === 'leading' ? 'ldOverlap' : 'edOverlap')
  if (direction === 'bull' ? w4 <= w2 : w4 >= w2) broken.push('wave4Start2')
  return broken
}

export function zigzagRules(points: WavePoint[], direction: Direction): RuleId[] {
  const map = Object.fromEntries(points.map((p) => [p.label, p.price]))
  const start = points[0]?.price
  const a = map['A']
  const b = map['B']
  const c = map['C']
  const broken: RuleId[] = []
  if (start == null || a == null || b == null) return broken
  // direction is the direction of waves A and C. A bearish Zig-Zag falls, so B must stay below the start of A.
  if (direction === 'bear' ? b >= start : b <= start) broken.push('zzB')
  if (c != null && (direction === 'bear' ? c >= a : c <= a)) broken.push('zzC')
  return broken
}

export function labelsMatch(picked: string[], expected: string[]) {
  if (picked.length !== expected.length) return false
  return picked.every((l, i) => l === expected[i])
}

export function pricesClose(a: number, b: number, tol = 0.012) {
  const scale = Math.max(Math.abs(a), Math.abs(b), 1)
  return Math.abs(a - b) / scale <= tol
}
