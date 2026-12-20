# Adding a blog post

The lab blog is file-based. A new article is a folder of Markdown files. After you push to `main`, Vercel and GitHub Pages rebuild the site.

## Folder layout

```
src/content/blog/<slug>/
  en.md
  es.md
  fr.md
  pt.md
```

- `<slug>` becomes the URL: `/blog/<slug>`
- English (`en.md`) is required. Spanish, French, and Portuguese are optional.
- If a translation is missing, the app falls back to the English post and shows a short notice.

## Frontmatter

Each file starts with:

```md
---
title: The Three Unbreakable Rules of Elliott Wave Impulse Patterns
excerpt: One or two sentences for the card and the article deck.
description: Optional SEO meta description. Falls back to the excerpt.
seoTitle: Optional 50–60 character document title. Falls back to `title`.
date: 2026-12-19
category: rules
tags: [impulse, cardinal-rules]
practice: ch2
---
```

| Field | Values |
| --- | --- |
| `category` | `rules`, `fibonacci`, or `trading` |
| `practice` | `ch2`, `ch3`, `ch4`, `ch5`, `ch6`, `ch7`, or `drill` — used by the “Practice this in the Lab” button |
| `tags` | YAML list or `[comma, separated]` |

## Body

Use normal Markdown: headings, lists, **bold**, and links.

Callout box:

```md
:::callout Optional title
Short note.
:::
```

Key-rules box:

```md
:::rules Optional title
1. First rule
2. Second rule
:::
```

## Checklist

1. Create `src/content/blog/<slug>/en.md` and any translations.
2. Keep the same `date`, `category`, and `practice` values across languages.
3. Run `npm run build` and open `/blog/<slug>`. The build also regenerates `sitemap.xml` and the post HTML shell.
4. Commit and push to `main`.
