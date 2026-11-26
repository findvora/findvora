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
}: {
  href: string;
  name: string;
  sponsored: boolean;
  productId: string;
  merchantId: string;
}) {
  return (
    <a
      className="button"
      href={href}
      target="_blank"
      rel={sponsored ? "sponsored noopener noreferrer" : "noopener noreferrer"}
      onClick={() => {
        if (sponsored)
          track({ name: "affiliate_click", productId, merchantId });
      }}
    >
      View at {name} <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
