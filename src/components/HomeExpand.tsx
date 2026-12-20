import type { ReactNode } from 'react'
import { useI18n } from '../i18n/I18nContext'

type Props = {
  title?: string
  children: ReactNode
  testId?: string
}

export function HomeExpand({ title, children, testId }: Props) {
  const { tx } = useI18n()
  return (
    <details className="home-expand" data-testid={testId}>
      <summary>
        {title ? (
          title
        ) : (
          <>
            <span className="home-expand-closed">{tx('homeExpand')}</span>
            <span className="home-expand-open">{tx('homeCollapse')}</span>
          </>
        )}
      </summary>
      <div className="home-expand-body">{children}</div>
    </details>
  )
}
