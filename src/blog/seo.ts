const DEFAULT_TITLE = 'Elliott Wave DNA Lab'
const DEFAULT_DESCRIPTION =
  'Interactive Elliott Wave DNA learning and practice game in English, Spanish, French, and Portuguese.'

export function setPageMeta(title?: string, description?: string) {
  document.title = title ? `${title} · ${DEFAULT_TITLE}` : DEFAULT_TITLE
  const meta = document.querySelector('meta[name="description"]')
  if (meta) meta.setAttribute('content', description || DEFAULT_DESCRIPTION)
}
