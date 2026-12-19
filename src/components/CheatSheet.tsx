import { useI18n } from '../i18n/I18nContext'

type Props = { open: boolean; onClose: () => void }

export function CheatSheet({ open, onClose }: Props) {
  const { tx } = useI18n()
  if (!open) return null
  return (
    <div className="drawer-backdrop" onClick={onClose} role="presentation">
      <aside className="drawer" onClick={(e) => e.stopPropagation()} data-testid="cheat-sheet">
        <div className="row spread">
          <h2>{tx('cheatTitle')}</h2>
          <button type="button" className="ghost" onClick={onClose}>
            {tx('close')}
          </button>
        </div>
        <p className="muted">{tx('cheatLead')}</p>
        <h3>{tx('sectionRules')}</h3>
        <ul>
          <li>{tx('ch2L2')}</li>
          <li>{tx('ch3L2')}</li>
          <li>{tx('ch3L4')}</li>
          <li>{tx('ch4L2')}</li>
          <li>{tx('ch4L3')}</li>
          <li>{tx('ch4L4')}</li>
          <li>{tx('onlyAllRules')}</li>
        </ul>
        <h3>{tx('sectionPatterns')}</h3>
        <ul>
          <li>{tx('ch1L4')}</li>
          <li>{tx('ch5L2')}</li>
          <li>{tx('ch5L3')}</li>
          <li>{tx('ch5L4')}</li>
          <li>{tx('sevenWaveTrick')}</li>
          <li>{tx('alternation')}</li>
          <li>{tx('extensionNote')}</li>
          <li>{tx('truncation')}</li>
        </ul>
        <h3>{tx('sectionFib')}</h3>
        <ul>
          <li>{tx('fibRetrace')}</li>
          <li>{tx('fibExpand')}</li>
          <li>{tx('ch6L1')}</li>
          <li>{tx('ch6L2')}</li>
          <li>{tx('ch6L3')}</li>
        </ul>
        <h3>{tx('sectionRsi')}</h3>
        <p>{tx('rsiNote')}</p>
        <h3>{tx('sectionTrade')}</h3>
        <ul>
          <li>{tx('ch7L1')}</li>
          <li>{tx('consWave3')}</li>
          <li>{tx('consWave5')}</li>
          <li>{tx('consWaveC')}</li>
          <li>{tx('aggWave3')}</li>
          <li>{tx('aggWave5')}</li>
          <li>{tx('aggWaveC')}</li>
        </ul>
      </aside>
    </div>
  )
}
