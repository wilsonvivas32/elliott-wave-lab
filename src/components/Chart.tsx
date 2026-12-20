import { useMemo, useRef, type MouseEvent } from 'react'
import type { Candle, Pivot } from '../types'
import { formatPrice, rsi } from '../lib/market'

export type ChartMarker = {
  index: number
  label: string
  tone?: 'cyan' | 'amber' | 'rose' | 'emerald'
}

export type ChartLine = { from: number; to: number; tone?: 'cyan' | 'amber' | 'rose' }

export type FibDraw = { price: number; label: string; active?: boolean; id: string }

type Props = {
  candles: Candle[]
  pivots?: Pivot[]
  markers?: ChartMarker[]
  lines?: ChartLine[]
  clickable?: boolean
  onCandleClick?: (index: number, price: number) => void
  fibs?: FibDraw[]
  onFibClick?: (id: string) => void
  showRsi?: boolean
  rsiPicks?: number[]
  onRsiClick?: (index: number) => void
  trade?: { entry?: number; stop?: number; tp?: number }
  highlightWave?: string
  height?: number
  rsiLabel?: string
}

const TONE: Record<string, string> = {
  cyan: '#22d3ee',
  amber: '#fbbf24',
  rose: '#fb7185',
  emerald: '#34d399',
}

export function Chart({
  candles,
  pivots = [],
  markers = [],
  lines = [],
  clickable,
  onCandleClick,
  fibs = [],
  onFibClick,
  showRsi,
  rsiPicks = [],
  onRsiClick,
  trade,
  height = 360,
  rsiLabel = 'RSI (13)',
}: Props) {
  const svgRef = useRef<SVGSVGElement>(null)
  const padL = 10
  const padR = 62
  const padT = 16
  const priceH = showRsi ? height * 0.68 : height - 28
  const rsiH = showRsi ? height * 0.24 : 0
  const rsiTop = priceH + 10
  const width = 860

  const visible = candles
  const rsiVals = useMemo(() => rsi(visible.map((c) => c.c), 13), [visible])

  const { minP, maxP } = useMemo(() => {
    let min = Infinity
    let max = -Infinity
    for (const c of visible) {
      min = Math.min(min, c.l)
      max = Math.max(max, c.h)
    }
    for (const f of fibs) {
      min = Math.min(min, f.price)
      max = Math.max(max, f.price)
    }
    if (trade?.entry) {
      min = Math.min(min, trade.entry)
      max = Math.max(max, trade.entry)
    }
    if (trade?.stop) {
      min = Math.min(min, trade.stop)
      max = Math.max(max, trade.stop)
    }
    if (trade?.tp) {
      min = Math.min(min, trade.tp)
      max = Math.max(max, trade.tp)
    }
    const pad = (max - min) * 0.08 || 0.01
    return { minP: min - pad, maxP: max + pad }
  }, [visible, fibs, trade])

  const innerW = width - padL - padR
  const slot = innerW / Math.max(visible.length, 1)
  const xAt = (i: number) => padL + slot * i + slot / 2
  const yAt = (p: number) => padT + ((maxP - p) / (maxP - minP)) * (priceH - padT - 8)
  const yRsi = (v: number) => rsiTop + ((100 - v) / 100) * rsiH

  const priceFromY = (y: number) => maxP - ((y - padT) / (priceH - padT - 8)) * (maxP - minP)

  const handleClick = (ev: MouseEvent<SVGSVGElement>) => {
    const svg = svgRef.current
    if (!svg) return
    const rect = svg.getBoundingClientRect()
    const x = ((ev.clientX - rect.left) / rect.width) * width
    const y = ((ev.clientY - rect.top) / rect.height) * height
    if (showRsi && y >= rsiTop && onRsiClick) {
      const idx = Math.round((x - padL - slot / 2) / slot)
      onRsiClick(Math.max(0, Math.min(visible.length - 1, idx)))
      return
    }
    if (!clickable || !onCandleClick) return
    const idx = Math.round((x - padL - slot / 2) / slot)
    const i = Math.max(0, Math.min(visible.length - 1, idx))
    onCandleClick(i, priceFromY(y))
  }

  const markerMap = new Map(markers.map((m) => [m.index, m]))

  return (
    <div className="chart-scroll">
    <svg
      ref={svgRef}
      className="chart"
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Elliott Wave practice chart with labeled swing highs and lows"
      onClick={handleClick}
      data-testid="wave-chart"
    >
      <rect x="0" y="0" width={width} height={height} rx="12" fill="#0b1220" />
      {[0, 0.25, 0.5, 0.75, 1].map((g) => {
        const p = maxP - (maxP - minP) * g
        const y = yAt(p)
        return (
          <g key={g}>
            <line x1={padL} x2={width - padR} y1={y} y2={y} stroke="#1e293b" />
            <text x={width - padR + 6} y={y + 4} fill="#94a3b8" fontSize="13" fontFamily="IBM Plex Mono, monospace">
              {formatPrice(p)}
            </text>
          </g>
        )
      })}

      {fibs.map((f) => {
        const y = yAt(f.price)
        return (
          <g
            key={f.id}
            onClick={(e) => {
              e.stopPropagation()
              onFibClick?.(f.id)
            }}
            style={{ cursor: onFibClick ? 'pointer' : 'default' }}
            data-testid={`fib-${f.id}`}
          >
            <line
              x1={padL}
              x2={width - padR}
              y1={y}
              y2={y}
              stroke={f.active ? '#fbbf24' : '#38bdf8'}
              strokeDasharray="5 4"
              strokeWidth={f.active ? 2.4 : 1.2}
            />
            <rect x={padL + 4} y={Math.max(2, y - 9)} width={Math.min(78, 10 + f.label.length * 6)} height={16} rx="4" fill={f.active ? '#f59e0b' : '#0ea5e9'} />
            <text x={padL + 8} y={Math.max(14, y + 3)} fill="#041018" fontSize="10" fontWeight="700">
              {f.label}
            </text>
          </g>
        )
      })}

      {trade?.entry != null && (
        <line x1={padL} x2={width - padR} y1={yAt(trade.entry)} y2={yAt(trade.entry)} stroke="#22d3ee" strokeWidth="1.6" />
      )}
      {trade?.stop != null && (
        <line x1={padL} x2={width - padR} y1={yAt(trade.stop)} y2={yAt(trade.stop)} stroke="#fb7185" strokeWidth="1.6" />
      )}
      {trade?.tp != null && (
        <line x1={padL} x2={width - padR} y1={yAt(trade.tp)} y2={yAt(trade.tp)} stroke="#34d399" strokeWidth="1.6" />
      )}

      {visible.map((c, i) => {
        const x = xAt(i)
        const up = c.c >= c.o
        const color = up ? '#34d399' : '#fb7185'
        const bodyTop = yAt(Math.max(c.o, c.c))
        const bodyBot = yAt(Math.min(c.o, c.c))
        const bh = Math.max(bodyBot - bodyTop, 1.4)
        return (
          <g key={i}>
            <line x1={x} x2={x} y1={yAt(c.h)} y2={yAt(c.l)} stroke={color} strokeWidth="1.2" />
            <rect x={x - Math.max(slot * 0.32, 2)} y={bodyTop} width={Math.max(slot * 0.64, 3.2)} height={bh} fill={color} rx="0.6" />
          </g>
        )
      })}

      {lines.map((ln, i) => {
        const a = pivots.find((p) => p.index === ln.from) ?? { index: ln.from, price: visible[ln.from]?.c ?? 0 }
        const b = pivots.find((p) => p.index === ln.to) ?? { index: ln.to, price: visible[ln.to]?.c ?? 0 }
        return (
          <line
            key={i}
            x1={xAt(a.index)}
            y1={yAt(a.price)}
            x2={xAt(b.index)}
            y2={yAt(b.price)}
            stroke={TONE[ln.tone ?? 'cyan']}
            strokeWidth="2"
          />
        )
      })}

      {pivots.map((p) => {
        const m = markerMap.get(p.index)
        return (
          <g key={p.index}>
            <circle cx={xAt(p.index)} cy={yAt(p.price)} r={clickable ? 9 : 5.5} fill={m ? TONE[m.tone ?? 'amber'] : '#64748b'} stroke="#0b1220" strokeWidth="2" />
            {m && (
              <text
                x={xAt(p.index)}
                y={yAt(p.price) + (p.kind === 'high' ? -12 : 18)}
                textAnchor="middle"
                fill={TONE[m.tone ?? 'amber']}
                fontSize="15"
                fontWeight="700"
              >
                {m.label}
              </text>
            )}
          </g>
        )
      })}

      {markers
        .filter((m) => !pivots.some((p) => p.index === m.index))
        .map((m) => (
          <text key={`x-${m.index}`} x={xAt(m.index)} y={padT + 12} fill={TONE[m.tone ?? 'amber']} fontSize="12">
            {m.label}
          </text>
        ))}

      {showRsi && (
        <g>
          <rect x={padL} y={rsiTop} width={innerW} height={rsiH} fill="#0a101c" />
          <text x={padL + 6} y={rsiTop + 12} fill="#67e8f9" fontSize="11">
            {rsiLabel}
          </text>
          {[30, 50, 70].map((lv) => (
            <line key={lv} x1={padL} x2={width - padR} y1={yRsi(lv)} y2={yRsi(lv)} stroke="#1e293b" />
          ))}
          <polyline
            fill="none"
            stroke="#a78bfa"
            strokeWidth="1.6"
            points={rsiVals
              .map((v, i) => (v == null ? null : `${xAt(i)},${yRsi(v)}`))
              .filter(Boolean)
              .join(' ')}
          />
          {rsiPicks.map((i) => {
            const v = rsiVals[i]
            if (v == null) return null
            return <circle key={i} cx={xAt(i)} cy={yRsi(v)} r="5" fill="#fbbf24" />
          })}
        </g>
      )}
    </svg>
    </div>
  )
}
