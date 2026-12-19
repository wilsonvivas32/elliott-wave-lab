import type { Lang } from '../types'

type Props = {
  lang: Lang
}

const STAR =
  'M0,-1 L0.2245,-0.309 L0.9511,-0.309 L0.3633,0.118 L0.5878,0.809 L0,0.382 L-0.5878,0.809 L-0.3633,0.118 L-0.9511,-0.309 L-0.2245,-0.309 Z'

function UsFlag() {
  const stripeH = 20 / 13
  const cantonW = 15.2
  const cantonH = stripeH * 7
  const stars: { x: number; y: number }[] = []

  for (let row = 0; row < 9; row++) {
    const cols = row % 2 === 0 ? 6 : 5
    const x0 = row % 2 === 0 ? 1.35 : 2.55
    const xStep = row % 2 === 0 ? 2.5 : 2.5
    for (let col = 0; col < cols; col++) {
      stars.push({
        x: x0 + col * xStep,
        y: 1.15 + row * 1.15,
      })
    }
  }

  return (
    <>
      {Array.from({ length: 13 }, (_, i) => (
        <rect
          key={i}
          x="0"
          y={i * stripeH}
          width="30"
          height={stripeH + 0.02}
          fill={i % 2 === 0 ? '#B22234' : '#FFFFFF'}
        />
      ))}
      <rect x="0" y="0" width={cantonW} height={cantonH} fill="#3C3B6E" />
      {stars.map((star, i) => (
        <path
          key={i}
          d={STAR}
          fill="#FFFFFF"
          transform={`translate(${star.x} ${star.y}) scale(0.42)`}
        />
      ))}
    </>
  )
}

function EsFlag() {
  return (
    <>
      <rect x="0" y="0" width="30" height="20" fill="#AA151B" />
      <rect x="0" y="5" width="30" height="10" fill="#F1BF00" />
      <g transform="translate(7.4 10)">
        <path d="M-2.15,-3.15 H2.15 V1.05 C2.15,2.55 0,3.35 0,3.35 C0,3.35 -2.15,2.55 -2.15,1.05 Z" fill="#C60B1E" />
        <path d="M-2.15,-3.15 H0 V3.35 C0,3.35 -2.15,2.55 -2.15,1.05 Z" fill="#F1BF00" />
        <rect x="-2.15" y="-0.35" width="4.3" height="1.15" fill="#AA151B" />
        <rect x="-0.45" y="-3.15" width="0.9" height="4.2" fill="#FFFFFF" />
        <circle cx="0" cy="-3.55" r="0.55" fill="#C8A000" />
      </g>
    </>
  )
}

function FrFlag() {
  return (
    <>
      <rect x="0" y="0" width="10" height="20" fill="#002395" />
      <rect x="10" y="0" width="10" height="20" fill="#FFFFFF" />
      <rect x="20" y="0" width="10" height="20" fill="#ED2939" />
    </>
  )
}

function BrFlag() {
  return (
    <>
      <rect x="0" y="0" width="30" height="20" fill="#009B3A" />
      <polygon points="15,2.1 27.4,10 15,17.9 2.6,10" fill="#FEDF00" />
      <circle cx="15" cy="10" r="4.15" fill="#002776" />
      <path
        d="M11.05,10.85 C12.4,9.15 17.7,8.55 19.05,10.35"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="0.85"
        strokeLinecap="round"
      />
      <circle cx="13.3" cy="11.55" r="0.28" fill="#FFFFFF" />
      <circle cx="15" cy="12.05" r="0.28" fill="#FFFFFF" />
      <circle cx="16.7" cy="11.5" r="0.28" fill="#FFFFFF" />
      <circle cx="14.15" cy="8.55" r="0.26" fill="#FFFFFF" />
      <circle cx="15.85" cy="8.45" r="0.26" fill="#FFFFFF" />
    </>
  )
}

export function LanguageFlag({ lang }: Props) {
  const clipId = `lang-flag-${lang}`

  return (
    <svg
      className="lang-flag"
      viewBox="0 0 30 20"
      width="30"
      height="20"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y="0" width="30" height="20" rx="2.2" ry="2.2" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        {lang === 'en' && <UsFlag />}
        {lang === 'es' && <EsFlag />}
        {lang === 'fr' && <FrFlag />}
        {lang === 'pt' && <BrFlag />}
      </g>
      <rect
        x="0.4"
        y="0.4"
        width="29.2"
        height="19.2"
        rx="2"
        ry="2"
        fill="none"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="0.8"
      />
    </svg>
  )
}
