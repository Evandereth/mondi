# Mondi Nigeria Enterprises

Marketing website for Mondi Nigeria Enterprises, built with React and Vite.

## Development

```bash
npm install
npm run dev
```

## Checks

```bash
npm run lint
npm run build
```

## SEO and deployment

The production build prerenders the home, about, and contact routes as crawlable HTML and writes `sitemap.xml`, `robots.txt`, and `llms.txt` to `dist/`. Keep the canonical origin in `src/data/seo.js` and the matching sitemap/robots URLs in sync if the production domain changes. Submit the sitemap to Google Search Console and Bing Webmaster Tools after deployment.
