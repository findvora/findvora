"use client";
import { useSyncExternalStore } from "react";
import { MerchantLink } from "./analytics";
import { Disclosure } from "./disclosure";
import { Empty, StaticLink } from "./ui";
import { verifiedDeal } from "@/features/offers";
import type { MerchantOffer } from "@/types/catalog";
import { currency, locale } from "@/config/site";

type Deal = {
  offer: MerchantOffer;
  merchant: { id: string; name: string };
  href: string;
  sponsored: boolean;
  product: {
    id: string;
    slug: string;
    name: string;
    asin?: string;
    category?: string;
  };
};
function subscribe(callback: () => void) {
  const timer = window.setInterval(callback, 30_000);
  return () => window.clearInterval(timer);
}
const checkTime = () => Math.floor(Date.now() / 30_000) * 30_000;
const format = new Intl.NumberFormat(locale, { style: "currency", currency });
export function DealsClient({ offers }: { offers: Deal[] }) {
  const now = useSyncExternalStore(subscribe, checkTime, () => 0);
  const deals = offers.filter(({ offer }) => verifiedDeal(offer, now));
  if (!deals.length)
    return <Empty>No deals meet our verification criteria right now.</Empty>;
  return (
    <div className="stack">
      {deals.some(({ sponsored }) => sponsored) && <Disclosure />}
      <div className="card-grid">
        {deals.map(({ merchant, offer, href, sponsored, product }) => (
          <article className="card" key={offer.id}>
            <h2>
              <StaticLink href={`/products/${product.slug}/`}>
                {product.name}
              </StaticLink>
            </h2>
            <p>
              <strong>{format.format(offer.price!)}</strong>{" "}
              <del>{format.format(offer.originalPrice!)}</del>
            </p>
            <p>
              Verified{" "}
              <time dateTime={offer.lastVerifiedAt!}>
                {new Date(offer.lastVerifiedAt!).toLocaleString(locale, {
                  timeZone: "UTC",
                  timeZoneName: "short",
                })}
              </time>
              . Confirm the current price at {merchant.name}.
            </p>
            <div>
              <MerchantLink
                name={merchant.name}
                href={href}
                sponsored={sponsored}
                productId={product.id}
                merchantId={merchant.id}
                asin={product.asin}
                category={product.category}
                placement="deals"
              />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
