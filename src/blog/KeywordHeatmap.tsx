import { useI18n } from '../i18n/I18nContext'
import { heatmapScale, normalizeKeyword, type KeywordTerm } from './keywords'

type Props = {
  terms: KeywordTerm[]
  activeKeyword: string
  matchCount: number
  onSelect: (keyword: string) => void
  onClear: () => void
}

export function KeywordHeatmap({ terms, activeKeyword, matchCount, onSelect, onClear }: Props) {
  const { tx } = useI18n()
  const frequencies = terms.map((term) => term.documentFrequency)
  const min = frequencies.length ? Math.min(...frequencies) : 0
  const max = frequencies.length ? Math.max(...frequencies) : 1
  const activeId = normalizeKeyword(activeKeyword)

  return (
    <aside className="card blog-heatmap" data-testid="blog-heatmap">
      <p className="eyebrow">{tx('blogHeatmapEyebrow')}</p>
      <h2>{tx('blogHeatmapTitle')}</h2>
      <p className="muted blog-heatmap-lead">{tx('blogHeatmapLead')}</p>

      {activeKeyword ? (
        <div className="blog-heatmap-status" data-testid="blog-heatmap-status">
          <p>
            <span className="blog-heatmap-active-label">{tx('blogHeatmapActive')}</span>{' '}
            <strong>{activeKeyword}</strong>
          </p>
          <p className="muted" data-testid="blog-heatmap-count">
            {matchCount === 1
              ? tx('blogHeatmapMatchOne')
              : tx('blogHeatmapMatches').replace('{count}', String(matchCount))}
          </p>
          <button type="button" className="ghost" onClick={onClear} data-testid="blog-heatmap-clear">
            {tx('blogHeatmapClear')}
          </button>
        </div>
      ) : (
        <p className="muted blog-heatmap-hint">{tx('blogHeatmapHint')}</p>
      )}

      <div className="blog-heatmap-cloud" role="list" aria-label={tx('blogHeatmapLabel')}>
        {terms.map((term) => {
          const scale = heatmapScale(term.documentFrequency, min, max)
          const selected = Boolean(activeId) && (activeId === term.id || activeId === normalizeKeyword(term.label))
          return (
            <button
              key={term.id}
              type="button"
              role="listitem"
              className={selected ? 'blog-heat-term active' : 'blog-heat-term'}
              style={{
                fontSize: `${scale.fontSize}px`,
                fontWeight: scale.fontWeight,
                ['--heat' as string]: scale.t.toFixed(3),
              }}
              aria-pressed={selected}
              title={`${term.label} · ${term.documentFrequency}`}
              onClick={() => (selected ? onClear() : onSelect(term.label))}
              data-testid={`blog-heat-${term.id.replace(/\s+/g, '-')}`}
            >
              {term.label}
            </button>
          )
        })}
      </div>
    </aside>
  )
}
