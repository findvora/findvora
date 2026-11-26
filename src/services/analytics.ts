export type AnalyticsEvent =
  | { name: "product_view" | "category_view" | "article_view"; id: string }
  | { name: "search"; resultCount: number }
  | { name: "affiliate_click"; productId: string; merchantId: string }
  | { name: "comparison_view"; productIds: string[] };
export interface AnalyticsAdapter {
  track(event: AnalyticsEvent): void;
}
const adapter: AnalyticsAdapter | undefined = undefined;
export function track(event: AnalyticsEvent) {
  (adapter as AnalyticsAdapter | undefined)?.track(event);
}
