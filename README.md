# Elliott Wave DNA Lab

Interactive Elliott Wave learning and practice game grounded in the *Elliott Wave DNA* manual. Four languages: English, Spanish, French, and Portuguese.

## Run

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

Progress and language persist in `localStorage`. Open any page with `?lang=en`, `?lang=es`, `?lang=fr`, or `?lang=pt` to select that language. Educational use only — not investment advice.

## SEO

`npm run build` writes `dist/sitemap.xml`, `dist/robots.txt`, and per-route HTML shells for `/`, `/campaign`, `/drill`, `/blog`, `/blog/<slug>`, and `/contact`. Canonical URLs use `https://www.elliot-wave-lab.com`. Each public page includes `hreflang` alternates for English, Spanish, French, and Portuguese, Open Graph tags, and JSON-LD. The social preview image is `https://www.elliot-wave-lab.com/og-image.png`.

## Blog

The site includes a `/blog` section with localized articles. Direct URLs such as `/blog` and `/blog/<slug>` work on Vercel (static shells plus SPA rewrites) and GitHub Pages (static shells plus `404.html`). See [BLOG.md](./BLOG.md) to add a post.

## Contact

The `/contact` page is available in English, Spanish, French, and Portuguese. The form posts to the Vercel serverless endpoint `/api/contact`, which sends visitor messages to `wilsonvivas@elliot-wave-lab.com` through Zoho Mail SMTP. Direct visits to `/contact` use the same Vercel rewrite and GitHub Pages static-shell pattern as `/blog`. Visitors can also email `wilsonvivas@elliot-wave-lab.com` directly.

Set these environment variables on the Vercel project:

- `ZOHO_SMTP_PASS` (required): Zoho Mail app password for the SMTP user
- `ZOHO_SMTP_USER` (optional, default `wilsonvivas@elliot-wave-lab.com`)
- `ZOHO_SMTP_HOST` (optional, default `smtp.zoho.com`)
- `ZOHO_SMTP_PORT` (optional, default `465`)
- `CONTACT_TO_EMAIL` (optional, defaults to the SMTP user)
