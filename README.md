# Versalo landing page

Fictional product sample: one-click Shopify store translation into 30 languages.

## Stack

- Next.js (static `output: 'export'`)
- Tailwind CSS
- GitHub Pages deploy via Actions

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
# Local static export (no basePath)
npm run build

# GitHub Pages export (basePath=/versalo-landing)
GITHUB_PAGES=true npm run build
```

Output lands in `out/`.

## Live URL

https://alexskybrain.github.io/versalo-landing/

## PageSpeed re-check

1. Open https://pagespeed.web.dev/
2. Paste the live URL
3. Run **Mobile**
4. Target Performance ≥ 90
