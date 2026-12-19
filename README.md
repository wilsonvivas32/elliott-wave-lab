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

Progress and language persist in `localStorage`. Educational use only — not investment advice.

## Blog

The site includes a `/blog` section with localized articles. Direct URLs such as `/blog` and `/blog/<slug>` work on Vercel (SPA rewrites) and GitHub Pages (static shells plus `404.html`). See [BLOG.md](./BLOG.md) to add a post.

## Contact

The `/contact` page is available in English, Spanish, French, and Portuguese. The form sends visitor messages to `wilsonvivas@elliot-wave-lab.com`. Direct visits to `/contact` use the same Vercel rewrite and GitHub Pages static-shell pattern as `/blog`.
