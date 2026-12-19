import { marked } from 'marked'

marked.setOptions({
  gfm: true,
  breaks: false,
})

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function renderInlineMarkdown(src: string): string {
  return marked.parse(src.trim(), { async: false }) as string
}

export function renderMarkdown(src: string): string {
  const blocks: string[] = []
  const withTokens = src.replace(/:::(callout|rules)(?:\s+([^\n]+))?\n([\s\S]*?):::/g, (_all, kind: string, title: string | undefined, body: string) => {
    const heading = title?.trim() ? `<p class="blog-block-title">${escapeHtml(title.trim())}</p>` : ''
    const html = `<aside class="blog-${kind}">${heading}${renderInlineMarkdown(body)}</aside>`
    const token = `<!--BLOG_BLOCK_${blocks.length}-->`
    blocks.push(html)
    return `\n\n${token}\n\n`
  })

  let html = marked.parse(withTokens, { async: false }) as string
  blocks.forEach((block, index) => {
    html = html.replace(`<p><!--BLOG_BLOCK_${index}--></p>`, block).replace(`<!--BLOG_BLOCK_${index}-->`, block)
  })
  return html
}
