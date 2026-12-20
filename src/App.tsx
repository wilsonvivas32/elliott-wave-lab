import { useEffect, useMemo, useState } from 'react'
import { BlogIndex } from './blog/BlogIndex'
import { BlogPost } from './blog/BlogPost'
import { applyPageSeo } from './blog/seo'
import type { PracticeTarget } from './blog/types'
import { ContactPage } from './contact/ContactPage'
import { CONTACT_MAILTO } from './contact/submit'
import { CheatSheet } from './components/CheatSheet'
import { Chart } from './components/Chart'
import { HomePage } from './components/HomePage'
import { LanguageSwitcher } from './components/LanguageSwitcher'
import { chapters, chapterById, chapterMaxStars, chapterStars, allLevels, levelById } from './data/curriculum'
import { charts } from './data/scenarios'
import { FibRsiLab } from './games/FibRsiLab'
import { PatternHunter } from './games/PatternHunter'
import { TradeSimulator } from './games/TradeSimulator'
import { WaveLabeler } from './games/WaveLabeler'
import { useI18n } from './i18n/I18nContext'
import type { MessageKey } from './i18n'
import { applyDrill, applyResult, loadProgress, playerLevel, saveProgress } from './lib/storage'
import { currentPath, currentSearch, hrefFor, navigateTo, parseAppRoute } from './lib/router'
import type { Challenge, ProgressState } from './types'
import './App.css'

type View = 'home' | 'campaign' | 'chapter' | 'play' | 'drill' | 'dash' | 'blog' | 'post' | 'contact'

function starsGlyph(n: number) {
  return '★★★'.slice(0, n) + '☆☆☆'.slice(0, 3 - n)
}

function viewFromLocation(): { view: View; slug: string | null; chapterId?: string; drill?: boolean } {
  const route = parseAppRoute()
  if (route.kind === 'blog') return { view: 'blog', slug: null }
  if (route.kind === 'post') return { view: 'post', slug: route.slug }
  if (route.kind === 'contact') return { view: 'contact', slug: null }
  const params = currentSearch()
  const chapter = params.get('chapter')
  if (chapter && chapterById(chapter)) return { view: 'chapter', slug: null, chapterId: chapter }
  if (route.kind === 'drill' || params.get('drill') === '1') return { view: 'drill', slug: null, drill: true }
  if (route.kind === 'campaign') return { view: 'campaign', slug: null }
  return { view: 'home', slug: null }
}

export default function App() {
  const { lang, tx } = useI18n()
  const [boot] = useState(() => {
    const loc = viewFromLocation()
    const pick = loc.drill ? allLevels[Math.floor(Math.random() * allLevels.length)] : null
    return { loc, pick }
  })
  const initial = boot.loc
  const [view, setView] = useState<View>(initial.view)
  const [postSlug, setPostSlug] = useState<string | null>(initial.slug)
  const [chapterId, setChapterId] = useState(initial.chapterId ?? 'ch1')
  const [levelId, setLevelId] = useState<string | null>(boot.pick?.id ?? null)
  const [cheat, setCheat] = useState(false)
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress())
  const [drill, setDrill] = useState<Challenge | null>(boot.pick?.challenge ?? null)
  const [playKey, setPlayKey] = useState(0)
  const [confirmReset, setConfirmReset] = useState(false)

  const chapter = chapterById(chapterId) ?? chapters[0]
  const level = levelId ? levelById(levelId) : undefined
  const xpInfo = playerLevel(progress.xp)
  const accuracy = progress.accuracyTotal ? Math.round((progress.accuracyCorrect / progress.accuracyTotal) * 100) : 0
  const onBlog = view === 'blog' || view === 'post'
  const onContact = view === 'contact'
  const hideStats = onBlog || onContact

  const unlocked = (index: number) => {
    if (index <= 1) return true
    const prev = chapters[index - 2]
    return prev.levels.every((l) => progress.levels[l.id]?.completed)
  }

  const persist = (next: ProgressState) => {
    saveProgress(next)
    setProgress(next)
  }

  const finish = (id: string, correct: boolean, stars: number, drillMode = false) => {
    const gain = Math.round((correct ? 80 : 12) * (1 + Math.min(progress.streak, 8) * 0.15))
    persist(drillMode ? applyDrill(progress, correct, gain) : applyResult(progress, id, correct, stars, gain))
  }

  const startDrill = () => {
    const pool = allLevels
    const pick = pool[Math.floor(Math.random() * pool.length)]
    setDrill(pick.challenge)
    setLevelId(pick.id)
    setPlayKey((k) => k + 1)
    setView('drill')
    if (currentPath() !== '/drill') navigateTo('/drill')
  }

  const goApp = (next: View) => {
    const path = next === 'campaign' || next === 'chapter' || next === 'play' ? '/campaign' : '/'
    if (currentPath() !== path) navigateTo(path)
    setPostSlug(null)
    setView(next)
  }

  const blogKeywordQuery = () => {
    const keyword = currentSearch().get('keyword')?.trim()
    return keyword ? `?keyword=${encodeURIComponent(keyword)}` : ''
  }

  const goBlog = () => {
    navigateTo(`/blog${blogKeywordQuery()}`)
    setPostSlug(null)
    setView('blog')
  }

  const goPost = (slug: string) => {
    navigateTo(`/blog/${slug}${blogKeywordQuery()}`)
    setPostSlug(slug)
    setView('post')
  }

  const goContact = () => {
    navigateTo('/contact')
    setPostSlug(null)
    setView('contact')
  }

  const openPractice = (target: PracticeTarget) => {
    if (target === 'drill') {
      startDrill()
      return
    }
    setChapterId(target)
    setView('chapter')
    navigateTo(`/campaign?chapter=${target}`)
  }

  useEffect(() => {
    const sync = () => {
      const next = viewFromLocation()
      setView(next.view)
      setPostSlug(next.slug)
      if (next.chapterId) setChapterId(next.chapterId)
      if (next.drill) startDrill()
    }
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  useEffect(() => {
    if (view === 'blog') applyPageSeo({ kind: 'blog' }, lang)
    else if (view === 'contact') applyPageSeo({ kind: 'contact' }, lang)
    else if (view === 'campaign' || view === 'chapter' || view === 'play') applyPageSeo({ kind: 'campaign' }, lang)
    else if (view === 'drill') applyPageSeo({ kind: 'drill' }, lang)
    else if (view !== 'post') applyPageSeo({ kind: 'home' }, lang)
  }, [view, lang])

  const lessonChart = useMemo(() => {
    if (chapter.visual === 'cycle') return charts.cycle
    if (chapter.visual === 'endingDiagonal') return charts.ending
    if (chapter.visual === 'zigzag') return charts.zigzag
    if (chapter.visual === 'contractingTriangle') return charts.triangle
    return charts.impulseBull
  }, [chapter])

  const renderChallenge = (challenge: Challenge, id: string, drillMode = false) => {
    const done = (correct: boolean, stars: number) => finish(id, correct, stars, drillMode)
    if (challenge.mechanic === 'labeler') return <WaveLabeler key={playKey} challenge={challenge} onDone={done} />
    if (challenge.mechanic === 'hunter')
      return <PatternHunter key={playKey} challenge={challenge} streak={progress.streak} onDone={done} />
    if (challenge.mechanic === 'fibRsi') return <FibRsiLab key={playKey} challenge={challenge} onDone={done} />
    return <TradeSimulator key={playKey} challenge={challenge} onDone={done} />
  }

  return (
    <div className="app">
      <header className="topbar">
        <button type="button" className="brand" onClick={() => goApp('home')}>
          <span className="logo">EW</span>
          <span>
            <strong>{tx('appName')}</strong>
            <small>{tx('tagline')}</small>
          </span>
        </button>
        <nav>
          <button
            type="button"
            className={view === 'campaign' || view === 'chapter' || view === 'play' ? 'nav active' : 'nav'}
            onClick={() => goApp('campaign')}
          >
            {tx('navCampaign')}
          </button>
          <button type="button" className={view === 'drill' ? 'nav active' : 'nav'} onClick={startDrill}>
            {tx('navDrill')}
          </button>
          <button type="button" className={view === 'dash' ? 'nav active' : 'nav'} onClick={() => goApp('dash')}>
            {tx('navDash')}
          </button>
          <button
            type="button"
            className={onBlog ? 'nav active' : 'nav'}
            onClick={goBlog}
            data-testid="nav-blog"
          >
            {tx('navBlog')}
          </button>
          <button
            type="button"
            className={onContact ? 'nav active' : 'nav'}
            onClick={goContact}
            data-testid="nav-contact"
          >
            {tx('navContact')}
          </button>
          <button type="button" className="nav" onClick={() => setCheat(true)} data-testid="open-cheat">
            {tx('navCheat')}
          </button>
        </nav>
        <LanguageSwitcher />
      </header>

      {!hideStats && (
        <div className="statsbar">
          <span>
            {tx('level')} {xpInfo.level}
          </span>
          <div className="xpbar" aria-label={tx('xp')}>
            <i style={{ width: `${(xpInfo.into / xpInfo.need) * 100}%` }} />
          </div>
          <span>
            {tx('xp')} {progress.xp}
          </span>
          <span>
            {tx('streak')} {progress.streak}
          </span>
          <span>
            {tx('accuracy')} {accuracy}%
          </span>
        </div>
      )}

      <main>
        {view === 'home' && (
          <HomePage
            onCampaign={() => goApp('campaign')}
            onDrill={startDrill}
            onProgress={() => goApp('dash')}
            onBlog={goBlog}
            onContact={goContact}
          />
        )}

        {view === 'campaign' && (
          <section>
            <h1>{tx('campaignTitle')}</h1>
            <p className="muted">{tx('campaignLead')}</p>
            <div className="chapter-grid">
              {chapters.map((ch) => {
                const open = unlocked(ch.index)
                const stars = chapterStars(ch, progress.levels)
                return (
                  <article key={ch.id} className={`card chapter ${open ? '' : 'locked'}`}>
                    <p className="eyebrow">
                      {tx('level')} {ch.index}
                    </p>
                    <h2>{tx(ch.titleKey as MessageKey)}</h2>
                    <p>{tx(`${ch.id}Short` as MessageKey)}</p>
                    <p className="stars">{starsGlyph(Math.round((stars / chapterMaxStars(ch)) * 3))}</p>
                    <button
                      type="button"
                      className="primary"
                      disabled={!open}
                      onClick={() => {
                        setChapterId(ch.id)
                        setView('chapter')
                        navigateTo(`/campaign?chapter=${ch.id}`)
                      }}
                      data-testid={`open-${ch.id}`}
                    >
                      {open ? tx('startChapter') : tx('locked')}
                    </button>
                  </article>
                )
              })}
            </div>
          </section>
        )}

        {view === 'chapter' && (
          <section className="lesson-layout">
            <article className="card lesson">
              <p className="eyebrow">{tx('lessonTitle')}</p>
              <h1>{tx(chapter.titleKey as MessageKey)}</h1>
              {chapter.lessonKeys.map((k) => (
                <p key={k}>{tx(k as MessageKey)}</p>
              ))}
              {chapter.id === 'ch1' && <p>{tx('highLow')}</p>}
              {chapter.id === 'ch2' && (
                <>
                  <p>{tx('extensionNote')}</p>
                  <p>{tx('truncation')}</p>
                </>
              )}
              {chapter.id === 'ch5' && (
                <>
                  <p>{tx('alternation')}</p>
                  <p>{tx('sevenWaveTrick')}</p>
                </>
              )}
              {chapter.id === 'ch6' && <p>{tx('rsiNote')}</p>}
              <Chart
                candles={lessonChart.candles}
                pivots={lessonChart.pivots}
                markers={lessonChart.pivots.map((p, i) => ({
                  index: p.index,
                  label: lessonChart.labels[i] ?? '',
                  tone: 'amber',
                }))}
                lines={lessonChart.pivots.slice(1).map((p, i) => ({
                  from: lessonChart.pivots[i].index,
                  to: p.index,
                }))}
                height={280}
              />
            </article>
            <aside className="card">
              <h2>{tx('playChapter')}</h2>
              <ul className="level-list">
                {chapter.levels.map((lv) => {
                  const res = progress.levels[lv.id]
                  return (
                    <li key={lv.id}>
                      <div>
                        <strong>{tx(lv.titleKey as MessageKey)}</strong>
                        <small>
                          {lv.challenge.mechanic === 'labeler'
                            ? tx('mechanicLabeler')
                            : lv.challenge.mechanic === 'hunter'
                              ? tx('mechanicHunter')
                              : lv.challenge.mechanic === 'fibRsi'
                                ? tx('mechanicFib')
                                : tx('mechanicTrade')}
                        </small>
                      </div>
                      <span className="stars">{starsGlyph(res?.stars ?? 0)}</span>
                      <button
                        type="button"
                        className="primary"
                        onClick={() => {
                          setLevelId(lv.id)
                          setPlayKey((k) => k + 1)
                          setView('play')
                        }}
                        data-testid={`play-${lv.id}`}
                      >
                        {tx('playLevel')}
                      </button>
                    </li>
                  )
                })}
              </ul>
              <button type="button" className="ghost" onClick={() => setView('campaign')}>
                {tx('back')}
              </button>
            </aside>
          </section>
        )}

        {view === 'play' && level && (
          <section className="card">
            <div className="row spread">
              <div>
                <p className="eyebrow">{tx(chapterById(level.chapterId)?.titleKey as MessageKey)}</p>
                <h1>{tx(level.titleKey as MessageKey)}</h1>
              </div>
              <button type="button" className="ghost" onClick={() => setView('chapter')}>
                {tx('back')}
              </button>
            </div>
            {renderChallenge(level.challenge, level.id)}
            {progress.levels[level.id]?.completed && (
              <div className="row">
                <button
                  type="button"
                  className="primary"
                  data-testid="next-level"
                  onClick={() => {
                    const ch = chapterById(level.chapterId)
                    const idx = ch?.levels.findIndex((l) => l.id === level.id) ?? -1
                    const nxt = idx >= 0 ? ch?.levels[idx + 1] : undefined
                    if (nxt) {
                      setLevelId(nxt.id)
                      setPlayKey((k) => k + 1)
                    } else {
                      setView('chapter')
                    }
                  }}
                >
                  {tx('next')}
                </button>
              </div>
            )}
          </section>
        )}

        {view === 'drill' && drill && levelId && (
          <section className="card">
            <div className="row spread">
              <h1>{tx('drillTitle')}</h1>
              <button type="button" className="primary" onClick={startDrill} data-testid="next-drill">
                {tx('drillNext')}
              </button>
            </div>
            <p className="muted">{tx('drillLead')}</p>
            {renderChallenge(drill, levelId, true)}
          </section>
        )}

        {view === 'dash' && (
          <section className="card">
            <h1>{tx('dashboardTitle')}</h1>
            <p className="muted">{tx('dashboardLead')}</p>
            <div className="dash-grid">
              <div>
                <small>{tx('xp')}</small>
                <strong>{progress.xp}</strong>
              </div>
              <div>
                <small>{tx('bestStreak')}</small>
                <strong>{progress.bestStreak}</strong>
              </div>
              <div>
                <small>{tx('accuracy')}</small>
                <strong>{accuracy}%</strong>
              </div>
              <div>
                <small>{tx('levelsCleared')}</small>
                <strong>
                  {allLevels.filter((l) => progress.levels[l.id]?.completed).length}/{allLevels.length}
                </strong>
              </div>
            </div>
            <h2>{tx('stars')}</h2>
            <ul className="level-list">
              {chapters.map((ch) => (
                <li key={ch.id}>
                  <strong>{tx(ch.titleKey as MessageKey)}</strong>
                  <span>
                    {chapterStars(ch, progress.levels)}/{chapterMaxStars(ch)}
                  </span>
                </li>
              ))}
            </ul>
            <h2>{tx('badges')}</h2>
            <div className="row">
              {progress.badges.length === 0 && <p className="muted">{tx('noBadges')}</p>}
              {progress.badges.includes('streak5') && <span className="badge">{tx('badgeStreak5')}</span>}
              {progress.badges.includes('streak10') && <span className="badge">{tx('badgeStreak10')}</span>}
            </div>
            {!confirmReset ? (
              <button type="button" className="ghost" onClick={() => setConfirmReset(true)}>
                {tx('progressReset')}
              </button>
            ) : (
              <div className="row">
                <p>{tx('confirmReset')}</p>
                <button
                  type="button"
                  className="primary"
                  onClick={() => {
                    persist({
                      xp: 0,
                      streak: 0,
                      bestStreak: 0,
                      accuracyCorrect: 0,
                      accuracyTotal: 0,
                      levels: {},
                      badges: [],
                    })
                    setConfirmReset(false)
                  }}
                >
                  {tx('progressReset')}
                </button>
                <button type="button" className="ghost" onClick={() => setConfirmReset(false)}>
                  {tx('cancel')}
                </button>
              </div>
            )}
          </section>
        )}

        {view === 'blog' && <BlogIndex onOpenPost={goPost} />}
        {view === 'post' && postSlug && <BlogPost slug={postSlug} onBack={goBlog} onPractice={openPractice} />}
        {view === 'contact' && <ContactPage />}
      </main>
      <footer className="site-footer">
        <span>{tx('footerOwner')}</span>
        <a
          href={hrefFor('/blog')}
          onClick={(event) => {
            event.preventDefault()
            goBlog()
          }}
        >
          {tx('navBlog')}
        </a>
        <a
          href={hrefFor('/contact')}
          onClick={(event) => {
            event.preventDefault()
            goContact()
          }}
          data-testid="footer-contact"
        >
          {tx('navContact')}
        </a>
        <a href={CONTACT_MAILTO}>{tx('contactEmail')}</a>
      </footer>
      <CheatSheet open={cheat} onClose={() => setCheat(false)} />
    </div>
  )
}
