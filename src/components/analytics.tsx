"use client";
import { useEffect } from "react";
import { track, type AnalyticsEvent } from "@/services/analytics";
export function PageEvent({
  name,
  id,
}: {
  name: Extract<AnalyticsEvent, { id: string }>["name"];
  id: string;
}) {
  useEffect(() => track({ name, id }), [name, id]);
  return null;
}
export function MerchantLink({
  href,
  name,
  sponsored,
  productId,
  merchantId,
  asin,
  category,
  placement = "product_detail",
}: {
  href: string;
  name: string;
  sponsored: boolean;
  productId: string;
  merchantId: string;
  asin?: string;
  category?: string;
  placement?: "product_detail" | "deals" | "product_card";
}) {
  return (
    <a
      className="button"
      href={href}
      target="_blank"
      rel={sponsored ? "sponsored noopener noreferrer" : "noopener noreferrer"}
      onClick={() => {
        if (sponsored)
          track({
            name: "affiliate_click",
            productId,
            asin,
            category,
            provider: merchantId,
            placement,
          });
      }}
    >
      {merchantId === "amazon-us" ? "View on Amazon" : `View at ${name}`}{" "}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
