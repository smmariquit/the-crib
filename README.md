# the-crib

The site for The Crib at crib.stimmie.dev. The guide is built with Astro Starlight. The home page, legal pages and static assets live in `public/`, and `functions/api/` holds the Cloudflare Pages functions.

```
npm ci
npm run dev      # local site
npm run build    # writes dist/
```

Cloudflare Pages deploys `dist/` with `wrangler pages deploy dist --project-name=the-crib` (see `.github/workflows/deploy-cloudflare.yml`). Guide pages are Markdown in `src/content/docs/guide/`.
