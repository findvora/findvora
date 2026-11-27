# Findvora

Findvora is a US-focused shopping discovery site with a browsable catalog, side-by-side comparisons, and original buying guides.

## Run locally on Windows

Use Node.js 24 LTS or the verified local Node.js 26.13.1 with npm 11.20.0. The executable suffix works with PowerShell script restrictions.

```powershell
npm.cmd ci
npm.cmd run dev
```

Open http://localhost:3000 for the commercial preview. For isolated fixture testing, set `$env:FINDVORA_DEMO_CATALOG='true'` before starting the development server. Production builds exclude fixtures even if the flag is set.

## Verify and build

```powershell
npm.cmd test
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
```

Serve `out/` with a static HTTP server or run `npx.cmd --no-install wrangler dev` after building. Try Home Organization, Kitchen Solutions, and the Cabinet Organizer Fit Calculator. Pilot products and editorial plans require approval, and development fixtures stay out of production.

## Configuration

See [.env.example](.env.example) and the deployment guide. Set the canonical origin for an indexed production build. Leave affiliate flags false and GA4 unset until authorized. Public variables are embedded at build time. The official contact is `findvora@gmail.com`.

- [Architecture](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Affiliate compliance](docs/AFFILIATE_COMPLIANCE.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Content guidelines](docs/CONTENT_GUIDELINES.md)
- [Product catalog](docs/PRODUCT_CATALOG.md)
- [Analytics](docs/ANALYTICS.md)
- [SEO](docs/SEO.md)
- [Marketing](docs/MARKETING.md)
- [Product scoring and research import](docs/PRODUCT_SCORING.md)
