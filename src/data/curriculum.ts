import type { ChapterDef, Challenge, LevelDef } from '../types'
import { fibs, hunters, labelers, trades } from './scenarios'
import type { MessageKey } from '../i18n'

function level(chapterId: string, id: string, titleKey: MessageKey, challenge: Challenge): LevelDef {
  return { id, chapterId, titleKey, challenge }
}

export const chapters: ChapterDef[] = [
  {
    id: 'ch1',
    index: 1,
    titleKey: 'ch1Title',
    lessonKeys: ['ch1L1', 'ch1L2', 'ch1L3', 'ch1L4'],
    visual: 'cycle',
    levels: [
      level('ch1', 'ch1-l1', 'lvlCycle1', labelers.cycleMotive),
      level('ch1', 'ch1-l2', 'lvlCycle2', labelers.cycleCorr),
      level('ch1', 'ch1-l3', 'lvlCycle3', hunters.motiveVs),
      level('ch1', 'ch1-l4', 'lvlCycle4', hunters.fractal),
    ],
  },
  {
    id: 'ch2',
    index: 2,
    titleKey: 'ch2Title',
    lessonKeys: ['ch2L1', 'ch2L2', 'ch2L3', 'ch2L4'],
    visual: 'impulse',
    levels: [
      level('ch2', 'ch2-l1', 'lvlImp1', labelers.impulseBull),
      level('ch2', 'ch2-l2', 'lvlImp2', labelers.impulseBear),
      level('ch2', 'ch2-l3', 'lvlImp3', hunters.w2break),
      level('ch2', 'ch2-l4', 'lvlImp4', hunters.w3short),
      level('ch2', 'ch2-l5', 'lvlImp5', hunters.w4overlap),
      level('ch2', 'ch2-l6', 'lvlImp6', hunters.extendedId),
    ],
  },
  {
    id: 'ch3',
    index: 3,
    titleKey: 'ch3Title',
    lessonKeys: ['ch3L1', 'ch3L2', 'ch3L3', 'ch3L4'],
    visual: 'endingDiagonal',
    levels: [
      level('ch3', 'ch3-l1', 'lvlDiag1', labelers.leading),
      level('ch3', 'ch3-l2', 'lvlDiag2', hunters.leadingId),
      level('ch3', 'ch3-l3', 'lvlDiag3', labelers.ending),
      level('ch3', 'ch3-l4', 'lvlDiag4', hunters.endingId),
    ],
  },
  {
    id: 'ch4',
    index: 4,
    titleKey: 'ch4Title',
    lessonKeys: ['ch4L1', 'ch4L2', 'ch4L3', 'ch4L4'],
    visual: 'zigzag',
    levels: [
      level('ch4', 'ch4-l1', 'lvlCor1', labelers.zigzag),
      level('ch4', 'ch4-l2', 'lvlCor2', hunters.regularId),
      level('ch4', 'ch4-l3', 'lvlCor3', hunters.expandedId),
      level('ch4', 'ch4-l4', 'lvlCor4', hunters.runningId),
      level('ch4', 'ch4-l5', 'lvlCor5', hunters.zzFail),
    ],
  },
  {
    id: 'ch5',
    index: 5,
    titleKey: 'ch5Title',
    lessonKeys: ['ch5L1', 'ch5L2', 'ch5L3', 'ch5L4'],
    visual: 'contractingTriangle',
    levels: [
      level('ch5', 'ch5-l1', 'lvlTri1', hunters.triangleId),
      level('ch5', 'ch5-l2', 'lvlTri2', labelers.wxy),
      level('ch5', 'ch5-l3', 'lvlTri3', hunters.tripleId),
      level('ch5', 'ch5-l4', 'lvlTri4', hunters.alternation),
    ],
  },
  {
    id: 'ch6',
    index: 6,
    titleKey: 'ch6Title',
    lessonKeys: ['ch6L1', 'ch6L2', 'ch6L3', 'ch6L4'],
    visual: 'impulse',
    levels: [
      level('ch6', 'ch6-l1', 'lvlFib1', fibs.w2),
      level('ch6', 'ch6-l2', 'lvlFib2', fibs.w3),
      level('ch6', 'ch6-l3', 'lvlFib3', fibs.w4),
      level('ch6', 'ch6-l4', 'lvlFib4', fibs.rsi5),
      level('ch6', 'ch6-l5', 'lvlFib5', fibs.cBoth),
    ],
  },
  {
    id: 'ch7',
    index: 7,
    titleKey: 'ch7Title',
    lessonKeys: ['ch7L1', 'ch7L2', 'ch7L3', 'ch7L4'],
    visual: 'impulse',
    levels: [
      level('ch7', 'ch7-l1', 'lvlTr1', trades.consW3),
      level('ch7', 'ch7-l2', 'lvlTr2', trades.aggW3),
      level('ch7', 'ch7-l3', 'lvlTr3', trades.consW5),
      level('ch7', 'ch7-l4', 'lvlTr4', trades.waveC),
    ],
  },
]

export const allLevels = chapters.flatMap((c) => c.levels)

export function chapterById(id: string) {
  return chapters.find((c) => c.id === id)
}

export function levelById(id: string) {
  return allLevels.find((l) => l.id === id)
}

export function chapterStars(chapter: ChapterDef, levels: Record<string, { stars: number }>) {
  return chapter.levels.reduce((sum, l) => sum + (levels[l.id]?.stars ?? 0), 0)
}

export function chapterMaxStars(chapter: ChapterDef) {
  return chapter.levels.length * 3
}
