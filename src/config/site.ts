function origin(value: string | undefined) {
  try {
    const url = new URL(value ?? "");
    if (
      url.protocol === "https:" &&
      !url.username &&
      !url.password &&
      url.pathname === "/" &&
      !url.search &&
      !url.hash
    )
      return url.origin;
  } catch {}
  return null;
}
export const siteUrl = "https://shopfindvora.com";
const cloudflareProduction =
  process.env.WORKERS_CI === "1" && process.env.WORKERS_CI_BRANCH === "main";
export const indexable =
  process.env.NODE_ENV === "production" &&
  origin(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (cloudflareProduction ? siteUrl : undefined),
  ) === siteUrl;
export const contactEmail = "findvora@gmail.com";
export const affiliatesEnabled =
  process.env.NEXT_PUBLIC_AFFILIATES_ENABLED === "true";
export const amazonActive =
  affiliatesEnabled &&
  process.env.NEXT_PUBLIC_AMAZON_ASSOCIATES_ACTIVE === "true";
export const locale = "en-US";
export const currency = "USD";
