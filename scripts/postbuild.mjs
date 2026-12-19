import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const dist = 'dist'

function rewriteHtml(html) {
  const js = html.match(/src="\.\/assets\/([^"]+\.js)"/)?.[1]
  const css = html.match(/href="\.\/assets\/([^"]+\.css)"/)?.[1]
  if (!js) throw new Error('Could not find the built JavaScript asset in index.html')

  const loader = `<script>
      (function () {
        var path = location.pathname;
        var prefix = '/elliott-wave-lab';
        var base = path === prefix || path.indexOf(prefix + '/') === 0 ? prefix + '/' : '/';
        document.write('<base href="' + base + '">');
        document.write('<link rel="icon" type="image/svg+xml" href="' + base + 'favicon.svg" />');
        ${css ? `document.write('<link rel="stylesheet" crossorigin href="' + base + 'assets/${css}" />');` : ''}
        document.write('<script type="module" crossorigin src="' + base + 'assets/${js}"><\\/script>');
      })();
    </script>`

  return html
    .replace(/<script>\s*\(function \(\) \{[\s\S]*?<\/script>\s*/, '')
    .replace(/<link rel="icon"[^>]*>\s*/, '')
    .replace(/<script type="module"[^>]*><\/script>\s*/, '')
    .replace(/<link rel="stylesheet"[^>]*>\s*/, '')
    .replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n    ${loader}`)
}

const html = rewriteHtml(readFileSync(join(dist, 'index.html'), 'utf8'))
writeFileSync(join(dist, 'index.html'), html)
writeFileSync(join(dist, '404.html'), html)

const blogRoot = join('src', 'content', 'blog')
const slugs = readdirSync(blogRoot, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)

mkdirSync(join(dist, 'blog'), { recursive: true })
writeFileSync(join(dist, 'blog', 'index.html'), html)

for (const slug of slugs) {
  mkdirSync(join(dist, 'blog', slug), { recursive: true })
  writeFileSync(join(dist, 'blog', slug, 'index.html'), html)
}

mkdirSync(join(dist, 'contact'), { recursive: true })
writeFileSync(join(dist, 'contact', 'index.html'), html)

console.log(`Wrote SPA shells for /blog, ${slugs.length} posts, and /contact`)
