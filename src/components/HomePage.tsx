import { useI18n } from '../i18n/I18nContext'
import { HomeExpand } from './HomeExpand'

type Props = {
  onCampaign: () => void
  onDrill: () => void
  onProgress: () => void
  onBlog: () => void
  onContact: () => void
}

const PILLARS = [
  { title: 'homePillarMotiveTitle', body: 'homePillarMotiveBody' },
  { title: 'homePillarCorrectiveTitle', body: 'homePillarCorrectiveBody' },
  { title: 'homePillarFibTitle', body: 'homePillarFibBody' },
  { title: 'homePillarInvalidTitle', body: 'homePillarInvalidBody' },
] as const

const STEPS = [
  {
    n: '1',
    title: 'homeStep1Title',
    body: 'homeStep1Body',
    more: 'homeStep1More',
    cta: 'homeStep1Cta',
    action: 'campaign',
    testId: 'home-step-campaign',
  },
  {
    n: '2',
    title: 'homeStep2Title',
    body: 'homeStep2Body',
    more: 'homeStep2More',
    cta: 'homeStep2Cta',
    action: 'drill',
    testId: 'home-step-drill',
  },
  {
    n: '3',
    title: 'homeStep3Title',
    body: 'homeStep3Body',
    more: 'homeStep3More',
    cta: 'homeStep3Cta',
    action: 'progress',
    testId: 'home-step-progress',
  },
  {
    n: '4',
    title: 'homeStep4Title',
    body: 'homeStep4Body',
    more: 'homeStep4More',
    cta: 'homeStep4Cta',
    action: 'blog',
    testId: 'home-step-blog',
  },
] as const

const PRO_POINTS = [
  { title: 'homePro1Title', body: 'homePro1Body' },
  { title: 'homePro2Title', body: 'homePro2Body' },
  { title: 'homePro3Title', body: 'homePro3Body' },
  { title: 'homePro4Title', body: 'homePro4Body' },
  { title: 'homePro5Title', body: 'homePro5Body' },
] as const

const PRO_USES = [
  { title: 'homeProUse1Title', body: 'homeProUse1Body' },
  { title: 'homeProUse2Title', body: 'homeProUse2Body' },
  { title: 'homeProUse3Title', body: 'homeProUse3Body' },
] as const

const FAQS = [
  { q: 'homeFaq1Q', a: 'homeFaq1A' },
  { q: 'homeFaq2Q', a: 'homeFaq2A' },
  { q: 'homeFaq3Q', a: 'homeFaq3A' },
  { q: 'homeFaq4Q', a: 'homeFaq4A' },
  { q: 'homeFaq5Q', a: 'homeFaq5A' },
  { q: 'homeFaq6Q', a: 'homeFaq6A' },
] as const

export function HomePage({ onCampaign, onDrill, onProgress, onBlog, onContact }: Props) {
  const { tx } = useI18n()

  const run = (action: (typeof STEPS)[number]['action']) => {
    if (action === 'campaign') onCampaign()
    else if (action === 'drill') onDrill()
    else if (action === 'progress') onProgress()
    else onBlog()
  }

  return (
    <div className="home-stack">
      <section className="hero card" aria-labelledby="home-hero-title">
        <p className="eyebrow">{tx('sourceNote')}</p>
        <h1 id="home-hero-title">{tx('appName')}</h1>
        <p className="home-hero-lead">{tx('homeHeroLead')}</p>
        <div className="row">
          <button type="button" className="primary" onClick={onCampaign} data-testid="enter-campaign">
            {tx('homeCta')}
          </button>
          <button type="button" className="ghost" onClick={onDrill} data-testid="home-drill">
            {tx('homeDrill')}
          </button>
          <button type="button" className="ghost" onClick={onBlog} data-testid="home-blog">
            {tx('navBlog')}
          </button>
          <button type="button" className="ghost" onClick={onContact} data-testid="home-contact">
            {tx('navContact')}
          </button>
        </div>
        <p className="disclaimer">{tx('disclaimer')}</p>
      </section>

      <section className="card home-section" aria-labelledby="home-about-title">
        <p className="eyebrow">{tx('homeAboutEyebrow')}</p>
        <h2 id="home-about-title">{tx('homeAboutTitle')}</h2>
        <p className="home-lead">{tx('homeAboutLead')}</p>
        <p>{tx('homeAboutP1')}</p>
        <p>{tx('homeAboutP2')}</p>
        <div className="home-pillar-grid">
          {PILLARS.map((pillar) => (
            <article key={pillar.title} className="home-tile">
              <h3>{tx(pillar.title)}</h3>
              <p>{tx(pillar.body)}</p>
            </article>
          ))}
        </div>
        <HomeExpand title={tx('homeAboutMore')} testId="home-about-more">
          <p>{tx('homeAboutMoreBody')}</p>
        </HomeExpand>
      </section>

      <section className="card home-section" aria-labelledby="home-how-title">
        <p className="eyebrow">{tx('homeHowEyebrow')}</p>
        <h2 id="home-how-title">{tx('homeHowTitle')}</h2>
        <p className="home-lead">{tx('homeHowLead')}</p>
        <ol className="home-steps">
          {STEPS.map((step) => (
            <li key={step.n} className="home-step">
              <span className="home-step-n" aria-hidden="true">
                {step.n}
              </span>
              <div>
                <h3>{tx(step.title)}</h3>
                <p>{tx(step.body)}</p>
                <div className="row">
                  <button
                    type="button"
                    className={step.action === 'campaign' || step.action === 'drill' ? 'primary' : 'ghost'}
                    onClick={() => run(step.action)}
                    data-testid={step.testId}
                  >
                    {tx(step.cta)}
                  </button>
                </div>
                <HomeExpand testId={`${step.testId}-more`}>
                  <p>{tx(step.more)}</p>
                </HomeExpand>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="card home-section" aria-labelledby="home-pro-title">
        <p className="eyebrow">{tx('homeProEyebrow')}</p>
        <h2 id="home-pro-title">{tx('homeProTitle')}</h2>
        <p className="home-lead">{tx('homeProLead')}</p>
        <div className="home-pro-grid">
          {PRO_POINTS.map((point) => (
            <article key={point.title} className="home-tile">
              <h3>{tx(point.title)}</h3>
              <p>{tx(point.body)}</p>
            </article>
          ))}
        </div>
        <HomeExpand title={tx('homeProUse')} testId="home-pro-use">
          <div className="home-use-list">
            {PRO_USES.map((item) => (
              <article key={item.title}>
                <h3>{tx(item.title)}</h3>
                <p>{tx(item.body)}</p>
              </article>
            ))}
          </div>
        </HomeExpand>
        <div className="row">
          <button type="button" className="primary" onClick={onDrill} data-testid="home-pro-drill">
            {tx('homeDrill')}
          </button>
          <button type="button" className="ghost" onClick={onCampaign}>
            {tx('homeCta')}
          </button>
        </div>
      </section>

      <section className="card home-section" aria-labelledby="home-faq-title">
        <p className="eyebrow">{tx('homeFaqEyebrow')}</p>
        <h2 id="home-faq-title">{tx('homeFaqTitle')}</h2>
        <p className="home-lead">{tx('homeFaqLead')}</p>
        <div className="home-faq">
          {FAQS.map((item, index) => (
            <HomeExpand key={item.q} title={tx(item.q)} testId={`home-faq-${index + 1}`}>
              <p>{tx(item.a)}</p>
            </HomeExpand>
          ))}
        </div>
      </section>

      <section className="card home-section home-elliott" aria-labelledby="home-elliott-title">
        <p className="eyebrow">{tx('homeElliottEyebrow')}</p>
        <div className="home-elliott-layout">
          <img
            src="/ralph-nelson-elliott.jpg"
            alt={tx('homeElliottAlt')}
            width={160}
            height={180}
          />
          <div>
            <h2 id="home-elliott-title">{tx('homeElliottName')}</h2>
            <p className="home-elliott-role">{tx('homeElliottRole')}</p>
            <p>{tx('homeElliottBio')}</p>
            <p className="home-elliott-credit">{tx('homeElliottCredit')}</p>
          </div>
        </div>
      </section>
    </div>
  )
}
