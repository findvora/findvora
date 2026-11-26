# Findvora

Findvora is a US-focused shopping discovery site with a browsable catalog, side-by-side comparisons, and original buying guides.

## Run locally on Windows

Use Node.js 24 LTS or the verified local Node.js 26.13.1 with npm 11.20.0. The executable suffix works with PowerShell script restrictions.

```powershell
npm.cmd ci
npm.cmd run dev
```

Open http://localhost:3000. Development includes four clearly marked demonstration products. Try searching for `keyboard`, filtering by Home Office, or comparing Compact Wireless Keyboard with Full-Size Wired Keyboard.

## Verify and build

```powershell
npm.cmd test
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
```

Serve `out/` with a static HTTP server for a production preview. The public export includes two buying guides and eight categories. Catalog, comparison, and deal sections show empty states until approved content is added. Format with `npm.cmd run format`.

## Configuration

See [.env.example](.env.example). Set the canonical HTTPS origin and public editorial email before launch. All public variables are embedded at build time. Demo products are available only through `next dev`.

- [Architecture](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Affiliate compliance](docs/AFFILIATE_COMPLIANCE.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Content guidelines](docs/CONTENT_GUIDELINES.md)
