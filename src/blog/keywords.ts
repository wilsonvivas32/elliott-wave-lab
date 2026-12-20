import type { Lang } from '../types'
import { listLocalizedPosts } from './posts'
import type { LocalizedPost } from './types'

export type KeywordTerm = {
  id: string
  label: string
  weight: number
  documentFrequency: number
}

export type RankedPost = LocalizedPost & { relevance: number }

const MAX_TERMS = 30

const STOP_WORDS: Record<Lang, Set<string>> = {
  en: words(`
    a about above after again against all also am an and any are as at be because been before being below
    between both but by can cannot could did do does doing down during each few for from further had has
    have having he her here hers herself him himself his how i if in into is it its itself just me more
    most my myself no nor not of off on once only or other our ours ourselves out over own same she should
    so some such than that the their theirs them themselves then there these they this those through to
    too under until up very was we were what when where which while who whom why will with would you your
    yours yourself yourselves may might must shall let via per vs etc using used use make made keep kept
    still even often usually always never every each same other more most less than then when where which
    while after before because through between into onto over under only just also well back away around
    about such both either neither one two three four five six seven eight nine ten first second third
    next last many much lot lots something anything everything nothing someone anyone everyone article
    articles blog post posts read reading chapter lab practice chart charts look looks looking see seen
    show shows shown tell tells told know known need needs needed want wants like likely rather quite
    almost already yet however therefore thus hence whether without within across along among upon
    whose whom whoever wherever whenever whatever itself themselves
    larger structure timeframe leading ending extended five nine cardinal
    start end finish confirm inside extreme pattern shortest target checklist prints
    rule rules trend elliott dna
    enter stays trade matches pending order
  `),
  es: words(`
    a al algo algunas algunos ante antes como con contra cual cuales cuando de del desde donde dos el
    ella ellas ellos en entre era erais eran eras eres es esa esas ese eso esos esta estaba estaban
    estado estar estas este esto estos fue fueron fui fuimos ha han has hasta hay la las le les lo los
    mas me mi mis mucho muchos muy nada ni no nos nosotras nosotros nuestra nuestras nuestro nuestros
    o os otra otras otro otros para pero poco por porque que quien quienes se sea sean segun ser si
    sido siendo sin sobre sois somos son soy su sus tambien te tiene tienen toda todas todo todos tu
    tus un una uno unos y ya articulo articulos blog leer lectura capitulo laboratorio practica grafico
    graficos mira mirar ver visto hacer hecho usar usado usando puede pueden debe deben hay mas menos
    cada mismo misma mismos mismas otro otra otros otras este esta estos estas ese esa esos esas
    cuando donde como porque aunque mientras despues antes entonces asi tambien solo solamente
    siempre nunca ahora luego aqui alli alla muy tan tanto tanta tantos tantas
    cinco nueve mayor estructura temporalidad zig zag cardinales
    tres conteo final tendencia motriz regla reglas elliott inicio confirma dentro
    espera extremo objetivo imprime primero manual menudo corta
    sigue suele entra coinciden retroceder marcos varios
  `),
  fr: words(`
    a afin ai ainsi au aucun aussi autre autres aux avec avait avons ayant bon car ce cela ces cet
    cette ceux chaque chez comme comment dans de des du elle elles en encore entre est et etaient
    etais etait etant ete etre eu fait faites fois font hors ici il ils je la le les leur leurs lui
    ma mais me meme mes moi moins mon ne ni nos notre nous on ont ou par parce pas peu peut plus
    pour pourquoi quand que quel quelle quelles quels qui sa sans se sera ses si sien soit sont sous
    soyez suis sur ta te tes toi ton tous tout toute toutes tu un une vos votre vous y article articles
    blog lire lecture chapitre labo pratique graphique graphiques voir vu faire fait utiliser utilise
    peut peuvent doit doivent plus moins chaque meme autre autres cette ces cet ce cettes
    quand ou comme parce alors ainsi aussi seulement toujours jamais maintenant ensuite ici
    tres tant telle tels telles
    cinq neuf superieure structure unites depart deja cardinales
    trois decompte tendance motrice regle regles elliott courte
    attendez confirmez extreme fin interieur reste correspond lorsque contre imprime
    manuel casse cible liste avant retrace souvent reperer
  `),
  pt: words(`
    a ao aos aquela aquelas aquele aqueles aquilo as ate com como da das de dela delas dele deles
    depois do dos e ela elas ele eles em entre era eram essa essas esse esses esta estava estavam
    este estes eu foi fomos for foram ha isso isto ja la lhe lhes mais mas me mesmo meu meus minha
    minhas muito na nas nem no nos nossa nossas nosso nossos num numa o os ou para pela pelas pelo
    pelos por qual quando que quem se sem ser seu seus so sua suas tambem te tem tinha tinham tu
    tua tuas um uma voce voces artigo artigos blog ler leitura capitulo laboratorio pratica grafico
    graficos ver visto fazer feito usar usado usando pode podem deve devem mais menos cada mesmo
    mesma mesmos mesmas outro outra outros outras este esta estes estas esse essa esses essas
    quando onde como porque embora enquanto depois antes entao assim tambem so somente sempre
    nunca agora depois aqui ali muito tao tanto tanta tantos tantas
    cinco nove maior estrutura contra zig cardinais
    tres contagem tendencia motriz regra regras elliott inicio confirme continua
    costuma dentro extremo fim muitas padrao primeiro manual fica nao
    forma vezes todas coincidem varios
  `),
}

const WAVE_NOUN: Record<Lang, string> = {
  en: 'wave',
  es: 'onda',
  fr: 'vague',
  pt: 'onda',
}

const WAVE_LABEL: Record<Lang, string> = {
  en: 'Wave',
  es: 'Onda',
  fr: 'Vague',
  pt: 'Onda',
}

function words(block: string): Set<string> {
  return new Set(block.split(/\s+/).map((item) => item.trim()).filter(Boolean))
}

export function foldText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
}

export function normalizeKeyword(value: string): string {
  return foldText(value)
    .replace(/['’]/g, ' ')
    .replace(/[_/]+/g, ' ')
    .replace(/zig[\s-]*zag/g, 'zigzag')
    .replace(/-/g, ' ')
    .replace(/[^a-z0-9+\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function stripMarkdown(value: string): string {
  return value
    .replace(/:::[\s\S]*?:::/g, (block) => block.replace(/^:::.*$/gm, ' '))
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/!\[[^\]]*]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, ' ')
    .replace(/[*_>#~-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function titleCasePreserve(raw: string): string {
  return raw
    .replace(/[_/]+/g, ' ')
    .replace(/-/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

function prettyLabel(raw: string, lang: Lang): string {
  const normalized = normalizeKeyword(raw)
  if (!normalized) return raw.trim()

  const wave = normalized.match(/^(wave|waves|onda|ondas|vague|vagues)\s+([1-5a-e]|w|x|y|z)$/)
  if (wave) return `${WAVE_LABEL[lang]} ${wave[2].toUpperCase()}`

  if (normalized === 'rsi 13' || normalized === 'rsi13') return 'RSI(13)'
  if (normalized === 'rsi') return 'RSI'
  if (normalized === 'zigzag') return 'Zigzag'
  if (/^(1h|4h|5m|15m|30m|1d)$/.test(normalized)) return normalized.toUpperCase()

  const preserved = titleCasePreserve(raw)
  if (preserved && foldText(preserved).replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim() === normalized) {
    return preserved
      .split(' ')
      .map((part) => {
        const folded = foldText(part)
        if (/^(rsi|dna)$/.test(folded)) return folded.toUpperCase()
        if (/^(1h|4h|5m|15m|30m|1d)$/.test(folded)) return folded.toUpperCase()
        return part
      })
      .join(' ')
  }

  return normalized
    .split(' ')
    .map((part) => {
      if (/^(rsi|dna)$/.test(part)) return part.toUpperCase()
      if (/^(1h|4h|5m|15m|30m|1d)$/.test(part)) return part.toUpperCase()
      return part.charAt(0).toUpperCase() + part.slice(1)
    })
    .join(' ')
}

function isNoiseToken(token: string, lang: Lang): boolean {
  if (!token) return true
  if (STOP_WORDS[lang].has(token)) return true
  if (/^\d+$/.test(token) && token !== '13') return true
  if (token.length < 3 && !/^(1h|4h|5m|1d)$/.test(token)) return true
  return false
}

function tokenize(text: string, lang: Lang): string[] {
  const folded = foldText(stripMarkdown(text))
    .replace(/['’]/g, ' ')
    .replace(/zig[\s-]*zag/g, 'zigzag')
  const raw = folded.match(/[a-z0-9]+(?:[./][a-z0-9]+)?|[0-9]+[a-z]+/g) ?? []
  return raw
    .map((token) => token.replace(/[./]/g, ''))
    .filter((token) => !isNoiseToken(token, lang))
}

type SourceKind = 'tag' | 'title' | 'excerpt' | 'body'

type Accumulator = {
  id: string
  label: string
  tagHits: number
  titleHits: number
  excerptHits: number
  bodyHits: number
  docs: Set<string>
  fromTag: boolean
  fromTitle: boolean
}

function addTerm(
  bag: Map<string, Accumulator>,
  raw: string,
  lang: Lang,
  slug: string,
  source: SourceKind,
  count = 1,
) {
  const id = normalizeKeyword(raw)
  if (!id || id.length < 2) return
  const parts = id.split(' ')
  if (parts.some((part) => isNoiseToken(part, lang) && !/^[1-5a-e]$/.test(part) && part !== '13')) return
  if (parts.length === 1 && isNoiseToken(parts[0], lang) && !/^(1h|4h|5m|1d|13)$/.test(parts[0])) return

  const existing = bag.get(id) ?? {
    id,
    label: prettyLabel(raw, lang),
    tagHits: 0,
    titleHits: 0,
    excerptHits: 0,
    bodyHits: 0,
    docs: new Set<string>(),
    fromTag: false,
    fromTitle: false,
  }

  const nextLabel = prettyLabel(raw, lang)
  if (source === 'tag') {
    existing.tagHits += count
    existing.fromTag = true
    existing.label = nextLabel
  } else if (source === 'title') {
    existing.titleHits += count
    existing.fromTitle = true
    if (!existing.fromTag) existing.label = nextLabel
  } else if (source === 'excerpt') {
    existing.excerptHits += count
    if (!existing.fromTag && !existing.fromTitle) existing.label = nextLabel
  } else {
    existing.bodyHits += count
    if (!existing.fromTag && !existing.fromTitle && /\P{ASCII}/u.test(nextLabel)) {
      existing.label = nextLabel
    }
  }
  existing.docs.add(slug)
  bag.set(id, existing)
}

function extractWavePhrases(text: string, lang: Lang): string[] {
  const noun = WAVE_NOUN[lang]
  const folded = foldText(text)
  const pattern = new RegExp(`\\b(?:${noun}|${noun}s|wave|waves|onda|ondas|vague|vagues)\\s*([1-5]|[a-e]|w|x|y|z)\\b`, 'g')
  const found: string[] = []
  for (const match of folded.matchAll(pattern)) {
    found.push(`${noun} ${match[1]}`)
  }
  return found
}

function extractNgrams(tokens: string[], size: number): string[] {
  const grams: string[] = []
  for (let i = 0; i <= tokens.length - size; i += 1) {
    grams.push(tokens.slice(i, i + size).join(' '))
  }
  return grams
}

function collectFromText(
  bag: Map<string, Accumulator>,
  text: string,
  lang: Lang,
  slug: string,
  source: SourceKind,
) {
  const tokens = tokenize(text, lang)
  const counts = new Map<string, number>()
  const bump = (term: string) => counts.set(term, (counts.get(term) ?? 0) + 1)

  for (const token of tokens) bump(token)
  if (source !== 'body') {
    for (const gram of extractNgrams(tokens, 2)) bump(gram)
    for (const gram of extractNgrams(tokens, 3)) bump(gram)
  } else {
    for (const gram of extractNgrams(tokens, 2)) bump(gram)
  }
  for (const phrase of extractWavePhrases(text, lang)) bump(phrase)
  if (/\brsi\b/i.test(text) && /\b13\b/.test(text)) bump('rsi 13')
  for (const match of foldText(text).matchAll(/\b(1h|4h|5m|15m|30m|1d)\b/g)) bump(match[1])

  for (const [term, count] of counts) addTerm(bag, term, lang, slug, source, count)
}

function localizedCatalog(lang: Lang): LocalizedPost[] {
  return listLocalizedPosts(lang)
}

function isWavePhrase(id: string): boolean {
  return /^(wave|onda|vague)\s+[1-5a-e]$/.test(id)
}

function isWaveNoun(id: string, lang: Lang): boolean {
  return id === WAVE_NOUN[lang] || id === `${WAVE_NOUN[lang]}s` || id === 'wave' || id === 'waves'
}

function isWeakUnigram(term: Accumulator, lang: Lang, postCount: number): boolean {
  if (term.id.includes(' ')) return false
  if (isWaveNoun(term.id, lang) || term.id === 'elliott' || term.id === 'dna' || term.id === 'rsi') return true
  if (term.id === 'multi' || term.id === 'inicial' || term.id === 'final' || term.id === 'terminale') return true
  if (term.fromTag) return false
  if (term.docs.size >= postCount && !term.fromTitle) return true
  return term.id.length < 5
}

function isWeakPhrase(term: Accumulator, lang: Lang): boolean {
  if (!term.id.includes(' ')) return false
  if (term.fromTag || isWavePhrase(term.id) || term.id === 'rsi 13' || term.id === 'elliott wave') return false
  const parts = term.id.split(' ')
  if (parts[0] === parts[1]) return true
  if (parts.some((part) => part === 'dna' || part === 'elliott')) return true
  if (parts.some((part) => isWaveNoun(part, lang))) return true
  return parts.some((part) => part.length < 4 && !/^[1-5a-e]$/.test(part) && !/^(1h|4h|5m|1d)$/.test(part))
}

function selectionScore(term: Accumulator): number {
  return (
    (term.fromTag ? 48 : 0) +
    (isWavePhrase(term.id) ? 36 : 0) +
    (term.id === 'rsi 13' ? 30 : 0) +
    (term.fromTitle ? 16 : 0) +
    (term.id.includes(' ') ? 8 : 0) +
    term.docs.size * 4 +
    Math.min(term.bodyHits, 8) * 0.2
  )
}

export function buildKeywordHeatmap(lang: Lang): KeywordTerm[] {
  const posts = localizedCatalog(lang)
  const bag = new Map<string, Accumulator>()

  for (const post of posts) {
    for (const tag of post.tags) {
      addTerm(bag, tag, lang, post.slug, 'tag', 3)
    }
    collectFromText(bag, post.title, lang, post.slug, 'title')
    collectFromText(bag, post.excerpt, lang, post.slug, 'excerpt')
    collectFromText(bag, post.body, lang, post.slug, 'body')
  }

  const postCount = posts.length
  const tagTokens = new Set(
    posts.flatMap((post) => post.tags.flatMap((tag) => normalizeKeyword(tag).split(' '))).filter(Boolean),
  )
  const ranked = [...bag.values()]
    .filter((term) => {
      const df = term.docs.size
      if (isWeakUnigram(term, lang, postCount) || isWeakPhrase(term, lang)) return false
      if (term.id === 'rsi' && bag.has('rsi 13')) return false
      if (term.id.includes(' ') && !term.fromTag && !isWavePhrase(term.id) && term.id !== 'rsi 13') {
        if (df < 2 || (term.bodyHits === 0 && term.excerptHits === 0)) return false
        if (!term.id.split(' ').some((part) => tagTokens.has(part) || isWaveNoun(part, lang))) return false
      }
      if (term.fromTag || term.fromTitle || isWavePhrase(term.id)) return true
      if (term.id.includes(' ')) return df >= 2 || term.excerptHits > 0
      return df >= 2
    })
    .map((term) => ({
      id: term.id,
      label: term.label,
      weight: selectionScore(term),
      documentFrequency: term.docs.size,
    }))
    .sort((a, b) => b.weight - a.weight || b.documentFrequency - a.documentFrequency || a.label.localeCompare(b.label))

  const unique: KeywordTerm[] = []
  const seenIds = new Set<string>()
  const seenLabels = new Set<string>()
  for (const term of ranked) {
    const labelKey = normalizeKeyword(term.label)
    if (seenIds.has(term.id) || seenLabels.has(labelKey)) continue
    seenIds.add(term.id)
    seenLabels.add(labelKey)
    unique.push(term)
    if (unique.length >= MAX_TERMS) break
  }
  return unique
    .map((term) => ({ ...term, label: accentLabel(term.label, posts) }))
    .sort(
      (a, b) => b.documentFrequency - a.documentFrequency || b.weight - a.weight || a.label.localeCompare(b.label),
    )
}

function accentLabel(label: string, posts: LocalizedPost[]): string {
  const needle = normalizeKeyword(label)
  if (!needle || needle === 'rsi 13' || isWavePhrase(needle) || /^(1h|4h|5m|15m|30m|1d)$/.test(needle)) {
    return label
  }
  let fallback = label
  for (const post of posts) {
    const source = `${post.title} ${post.excerpt} ${post.body}`
    const folded = foldText(source)
    const pattern = needle
      .split(' ')
      .map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
      .join('[\\s-]+')
    const match = folded.match(new RegExp(pattern, 'i'))
    if (!match || match.index == null) continue
    const surface = source.slice(match.index, match.index + match[0].length).replace(/-/g, ' ')
    if (normalizeKeyword(surface) !== needle) continue
    const pretty = titleCasePreserve(surface)
    if (/\P{ASCII}/u.test(pretty)) return pretty
    fallback = pretty
  }
  return fallback
}

function countOccurrences(haystack: string, needle: string): number {
  if (!needle) return 0
  let count = 0
  let from = 0
  while (from <= haystack.length) {
    const index = haystack.indexOf(needle, from)
    if (index < 0) break
    const before = index === 0 ? ' ' : haystack[index - 1]
    const after = haystack[index + needle.length] ?? ' '
    const boundary = !/[a-z0-9]/.test(before) && !/[a-z0-9]/.test(after)
    if (boundary || needle.includes(' ')) count += 1
    from = index + Math.max(needle.length, 1)
  }
  return count
}

function fieldText(value: string): string {
  return normalizeKeyword(stripMarkdown(value))
}

export function scorePostForKeyword(post: LocalizedPost, keyword: string): number {
  const needle = normalizeKeyword(keyword)
  if (!needle) return 0

  const title = fieldText(post.title)
  const tags = fieldText(post.tags.join(' '))
  const excerpt = fieldText(post.excerpt)
  const body = fieldText(post.body)
  const description = fieldText(post.description ?? '')

  const titleHits = countOccurrences(` ${title} `, needle)
  const tagHits = countOccurrences(` ${tags} `, needle) + (tags.split(' ').includes(needle) ? 1 : 0)
  const excerptHits = countOccurrences(` ${excerpt} `, needle)
  const descriptionHits = countOccurrences(` ${description} `, needle)
  const bodyHits = countOccurrences(` ${body} `, needle)

  if (titleHits + tagHits + excerptHits + descriptionHits + bodyHits === 0) {
    const loose =
      title.includes(needle) || tags.includes(needle) || excerpt.includes(needle) || body.includes(needle)
    if (!loose) return 0
    return (
      (title.includes(needle) ? 80 : 0) +
      (tags.includes(needle) ? 60 : 0) +
      (excerpt.includes(needle) ? 25 : 0) +
      (body.includes(needle) ? 8 : 0)
    )
  }

  return titleHits * 100 + tagHits * 70 + excerptHits * 30 + descriptionHits * 20 + Math.min(bodyHits, 8) * 8
}

export function rankPostsByKeyword(posts: LocalizedPost[], keyword: string): RankedPost[] {
  const needle = keyword.trim()
  if (!needle) return posts.map((post) => ({ ...post, relevance: 0 }))

  return posts
    .map((post) => ({ ...post, relevance: scorePostForKeyword(post, needle) }))
    .filter((post) => post.relevance > 0)
    .sort((a, b) => b.relevance - a.relevance || b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))
}

export function heatmapScale(weight: number, min: number, max: number) {
  const t = max <= min ? 0.55 : (weight - min) / (max - min)
  return {
    t,
    fontSize: 12 + t * 14,
    fontWeight: Math.round(500 + t * 250),
  }
}
