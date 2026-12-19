import type { Lang, LevelResult, ProgressState } from '../types'

const LANG_KEY = 'ewdna.lang'
const PROGRESS_KEY = 'ewdna.progress'

export const emptyProgress = (): ProgressState => ({
  xp: 0,
  streak: 0,
  bestStreak: 0,
  accuracyCorrect: 0,
  accuracyTotal: 0,
  levels: {},
  badges: [],
})

export function loadLang(): Lang {
  const v = localStorage.getItem(LANG_KEY)
  if (v === 'en' || v === 'es' || v === 'fr' || v === 'pt') return v
  return 'en'
}

export function saveLang(lang: Lang) {
  localStorage.setItem(LANG_KEY, lang)
}

export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY)
    if (!raw) return emptyProgress()
    const parsed = JSON.parse(raw) as ProgressState
    return { ...emptyProgress(), ...parsed, levels: parsed.levels ?? {}, badges: parsed.badges ?? [] }
  } catch {
    return emptyProgress()
  }
}

export function saveProgress(state: ProgressState) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(state))
}

export function xpForLevel(level: number) {
  return 180 + (level - 1) * 40
}

export function playerLevel(xp: number) {
  let lvl = 1
  let remain = xp
  while (remain >= xpForLevel(lvl)) {
    remain -= xpForLevel(lvl)
    lvl += 1
  }
  return { level: lvl, into: remain, need: xpForLevel(lvl) }
}

export function applyDrill(state: ProgressState, correct: boolean, xpGain: number): ProgressState {
  const nextStreak = correct ? state.streak + 1 : 0
  const badges = new Set(state.badges)
  if (nextStreak >= 5) badges.add('streak5')
  if (nextStreak >= 10) badges.add('streak10')
  return {
    ...state,
    xp: state.xp + (correct ? xpGain : Math.round(xpGain * 0.15)),
    streak: nextStreak,
    bestStreak: Math.max(state.bestStreak, nextStreak),
    accuracyCorrect: state.accuracyCorrect + (correct ? 1 : 0),
    accuracyTotal: state.accuracyTotal + 1,
    badges: [...badges],
  }
}

export function applyResult(
  state: ProgressState,
  levelId: string,
  correct: boolean,
  stars: number,
  xpGain: number,
): ProgressState {
  const prev: LevelResult = state.levels[levelId] ?? {
    stars: 0,
    bestScore: 0,
    attempts: 0,
    completed: false,
  }
  const nextStreak = correct ? state.streak + 1 : 0
  const badges = new Set(state.badges)
  if (nextStreak >= 5) badges.add('streak5')
  if (nextStreak >= 10) badges.add('streak10')
  const levels = {
    ...state.levels,
    [levelId]: {
      stars: Math.max(prev.stars, stars),
      bestScore: Math.max(prev.bestScore, xpGain),
      attempts: prev.attempts + 1,
      completed: prev.completed || correct,
    },
  }
  return {
    ...state,
    xp: state.xp + (correct ? xpGain : Math.round(xpGain * 0.15)),
    streak: nextStreak,
    bestStreak: Math.max(state.bestStreak, nextStreak),
    accuracyCorrect: state.accuracyCorrect + (correct ? 1 : 0),
    accuracyTotal: state.accuracyTotal + 1,
    levels,
    badges: [...badges],
    lastPlayed: levelId,
  }
}
