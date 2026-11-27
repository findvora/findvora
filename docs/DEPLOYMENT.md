# Deployment

Findvora exports static files to `out/`. Cloudflare Workers Static Assets serves that directory using `wrangler.jsonc`. HTML routes use trailing slashes and unknown paths use the exported 404 page. The export includes the security headers from `public/_headers`.

## Verify locally on Windows

```powershell
npm.cmd ci
npm.cmd run build
npx.cmd --no-install wrangler deploy --dry-run
```

The dry run validates packaging locally. Use `npx.cmd --no-install wrangler dev` for a local preview of the static assets.

## Connect the GitHub repository

When ready to publish, open **Workers & Pages → Create application → Import a repository** and grant Cloudflare access to the private `findvora/findvora` repository. Select a Worker and enter these settings.

| Field             | Value                                                          |
| ----------------- | -------------------------------------------------------------- |
| Git repository    | `findvora/findvora`                                            |
| Worker name       | `findvora`, matching `wrangler.jsonc`                          |
| Production branch | `main`                                                         |
| Root directory    | Repository root (leave blank if the form supplies the default) |
| Build command     | `npm run build`                                                |
| Deploy command    | `npx wrangler deploy`                                          |
| Preview builds    | Disabled unless branch previews are wanted                     |
| API token         | Cloudflare-managed default                                     |

The assets directory is `./out` in Wrangler. In **Settings → Build → Build variables and secrets**, enter these plain-text variables before the production build.

| Variable                               | Value                                                                                                 |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `NODE_VERSION`                         | `24`                                                                                                  |
| `NEXT_PUBLIC_SITE_URL`                 | `https://shopfindvora.com` in production. Leave unset in previews to keep them out of search indexes. |
| `NEXT_PUBLIC_AFFILIATES_ENABLED`       | `false` until Findvora authorizes activation.                                                         |
| `NEXT_PUBLIC_AMAZON_ASSOCIATES_ACTIVE` | `false` until participation is active and Findvora authorizes activation.                             |
| `NEXT_PUBLIC_GA4_MEASUREMENT_ID`       | Unset until an approved GA4 stream and consent configuration are ready.                               |

In **Settings → Domains & Routes**, confirm the custom domain `shopfindvora.com` is assigned to the Worker. The canonical domain and public contact `findvora@gmail.com` are defined in `src/config/site.ts`. Rebuild after setting or changing a public build variable. Check HTTPS, redirects, the 404 page, response headers, sitemap and canonical URLs after publishing.

The connected production branch may trigger automatic deployments. Push or deploy only after approval. To roll back, select the previous known-good version in **Deployments → Version History**, review active bindings and use the rollback action. Revert or correct the source or build configuration so the following build keeps the fix.

Workers Builds on `main` uses the official origin when `NEXT_PUBLIC_SITE_URL` is unset or blank. It defaults both affiliate flags to true for this owner-authorized release, while honoring explicit values in Workers Builds. For a direct deployment, explicitly set the canonical URL and both affiliate flags to true in the build environment. GA4 remains unset. After publishing, verify the sitemap, robots.txt, the three new guides, and the product disclosures and links.

[Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/) · [Workers Builds settings](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/) · [Build image and Node version](https://developers.cloudflare.com/workers/ci-cd/builds/build-image/)

## Alternatives

Cloudflare Pages and Netlify can also serve `out/` as a static artifact. Check current plan limits and commercial terms before selecting a host. Vercel Hobby targets personal use.

[Cloudflare Pages](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/) · [Netlify plans](https://www.netlify.com/pricing/) · [Vercel Hobby](https://vercel.com/docs/plans/hobby)
