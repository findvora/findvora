# Findvora repository instructions

- Use `npm.cmd` and `npx.cmd` from PowerShell. Keep the Windows execution policy unchanged.
- Keep public copy in US English. Use USD for the US market.
- Preserve static export. Browser-side search, filters, and comparison can read query strings after hydration.
- Validate catalog records at the repository boundary. Keep demo records available only in development.
- Use authorized media and official merchant links. Treat prices, discount claims, ratings, stock, commissions, and hands-on testing claims as publishable only with evidence.
- Run `npm.cmd test`, `npm.cmd run lint`, `npm.cmd run typecheck`, and `npm.cmd run build` before release.
- See [architecture](docs/ARCHITECTURE.md) and [affiliate compliance](docs/AFFILIATE_COMPLIANCE.md).
