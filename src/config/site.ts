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
export const publicOrigin = origin(process.env.NEXT_PUBLIC_SITE_URL);
export const siteUrl = publicOrigin ?? "http://localhost:3000";
export const indexable = Boolean(
  publicOrigin && process.env.NODE_ENV === "production",
);
const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "";
export const contactEmail = /^[\w.+-]+@[\w.-]+\.[a-z]{2,}$/i.test(email)
  ? email
  : null;
export const amazonActive =
  process.env.NEXT_PUBLIC_AMAZON_ASSOCIATES_ACTIVE === "true";
export const locale = "en-US";
export const currency = "USD";
