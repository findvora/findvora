export type AnalyticsEvent =
  | { name: "page_view" }
  | { name: "product_view" | "category_view" | "guide_view"; id: string }
  | { name: "product_search"; resultCount: number }
  | {
      name: "product_filter";
      category: string;
      subcategory: string;
      merchant: string;
      sort: string;
    }
  | {
      name: "affiliate_click";
      productId: string;
      asin?: string;
      category?: string;
      provider: string;
      placement: "product_detail" | "deals" | "product_card";
    }
  | { name: "calculator_used"; result: string; unit: "cm" | "in" }
  | { name: "comparison_view"; productIds: string[] };

export const consentKey = "findvora:analytics";
const measurementId = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID ?? "";
let initialized = false;
type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
} & Record<string, unknown>;

export function campaignParams(search: string) {
  const params = new URLSearchParams(search);
  const fields = {
    utm_source: "campaign_source",
    utm_medium: "campaign_medium",
    utm_campaign: "campaign_name",
  };
  return Object.fromEntries(
    Object.entries(fields).flatMap(([key, name]) => {
      const value = params.get(key);
      return value && /^[A-Za-z0-9_-]{1,80}$/.test(value)
        ? [[name, value]]
        : [];
    }),
  );
}
export function eventParams(
  event: AnalyticsEvent,
  href: string,
  attribution: Record<string, string>,
) {
  const url = new URL(href);
  const base = {
    page_location: url.origin + url.pathname,
    page_referrer: "",
    ...attribution,
  };
  switch (event.name) {
    case "page_view":
      return base;
    case "affiliate_click":
      return {
        ...base,
        source_page: url.pathname,
        product_id: event.productId,
        asin: event.asin,
        category: event.category,
        affiliate_provider: event.provider,
        placement: event.placement,
      };
    case "product_search":
      return { ...base, result_count: event.resultCount };
    case "product_filter":
      return {
        ...base,
        category: event.category,
        subcategory: event.subcategory,
        merchant: event.merchant,
        sort: event.sort,
      };
    case "calculator_used":
      return { ...base, result: event.result, unit: event.unit };
    case "comparison_view":
      return { ...base, product_count: event.productIds.length };
    default:
      return { ...base, entity_id: event.id };
  }
}

export function subscribeConsent(callback: () => void) {
  window.addEventListener(consentKey, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(consentKey, callback);
    window.removeEventListener("storage", callback);
  };
}

export function configureAnalytics(id: string, granted: boolean) {
  if (!/^G-[A-Z0-9]+$/.test(id) || typeof window === "undefined") return;
  const w = window as unknown as AnalyticsWindow;
  const current = w[`ga-disable-${id}`];
  w[`ga-disable-${id}`] = !granted;
  if (initialized) {
    if (current !== !granted)
      w.gtag?.("consent", "update", {
        analytics_storage: granted ? "granted" : "denied",
      });
    return;
  }
  if (!granted) return;
  initialized = true;
  w.dataLayer = w.dataLayer ?? [];
  w.gtag = function () {
    // eslint-disable-next-line prefer-rest-params -- The Google tag queue uses the standard gtag Arguments object.
    w.dataLayer?.push(arguments);
  };
  w.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  w.gtag("js", new Date());
  w.gtag("config", id, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: window.location.origin + window.location.pathname,
    page_referrer: "",
  });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.append(script);
}

export function track(event: AnalyticsEvent) {
  if (typeof window === "undefined" || !/^G-[A-Z0-9]+$/.test(measurementId))
    return;
  let attribution = campaignParams(window.location.search);
  try {
    if (localStorage.getItem(consentKey) !== "granted") return;
    if (Object.keys(attribution).length)
      sessionStorage.setItem("findvora:campaign", JSON.stringify(attribution));
    else
      attribution = JSON.parse(
        sessionStorage.getItem("findvora:campaign") ?? "{}",
      );
  } catch {
    return;
  }
  configureAnalytics(measurementId, true);
  (window as unknown as AnalyticsWindow).gtag?.(
    "event",
    event.name,
    eventParams(event, window.location.href, attribution),
  );
}
