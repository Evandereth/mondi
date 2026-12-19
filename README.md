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

## Contact form deployment

The contact form posts to `contact.php` and requires PHP 8+ with SMTP access. Install the PHP mail dependency before building so Vite includes it with the PHP endpoint:

```bash
composer install --no-dev --optimize-autoloader
npm run build
```

Deploy the contents of `dist/` to a PHP-enabled web root. Configure these environment variables on the PHP host; do not commit SMTP credentials:

- `SMTP_HOST`
- `SMTP_PORT` (usually `587` for TLS or `465` for SSL)
- `SMTP_ENCRYPTION` (`tls` or `ssl`)
- `SMTP_USERNAME`
- `SMTP_PASSWORD`
- `SMTP_FROM` (a verified sender address; defaults to `SMTP_USERNAME`)
- `CONTACT_TO` (defaults to `admin@mondienterprises.com`)

The PHP host must execute `contact.php` rather than serve it as a static file.
