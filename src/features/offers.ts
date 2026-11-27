import { affiliatesEnabled, amazonActive } from "@/config/site";
import {
  externalUrl,
  type Merchant,
  type MerchantOffer,
  type Product,
} from "@/types/catalog";

export function commercialOffers(
  product: Product,
  merchants: readonly Merchant[],
) {
  if (product.editorialStatus !== "published") return [];
  return product.merchantOffers.flatMap((offer) => {
    if (!offer.isActive || offer.productId !== product.id) return [];
    const merchant = merchants.find(({ id }) => id === offer.merchantId);
    if (!merchant) return [];
    const host = new URL(merchant.website).hostname.replace(/^www\./, "");
    function owned(url: string) {
      if (!externalUrl.safeParse(url).success) return false;
      const destination = new URL(url);
      return (
        !destination.port &&
        (destination.hostname === host ||
          destination.hostname.endsWith("." + host))
      );
    }
    if (!owned(offer.destinationUrl)) return [];
    const sponsored =
      affiliatesEnabled &&
      merchant.status === "active" &&
      (merchant.id !== "amazon-us" || amazonActive) &&
      Boolean(offer.affiliateUrl && owned(offer.affiliateUrl));
    return [
      {
        offer: { ...offer, affiliateUrl: null },
        merchant,
        href: sponsored ? offer.affiliateUrl! : offer.destinationUrl,
        sponsored,
      },
    ];
  });
}

export function verifiedDeal(offer: MerchantOffer, now = Date.now()) {
  if (
    !offer.lastVerifiedAt ||
    offer.price === null ||
    offer.originalPrice === null
  )
    return false;
  const age = now - Date.parse(offer.lastVerifiedAt);
  return (
    offer.availability === "in-stock" &&
    offer.price < offer.originalPrice &&
    age >= 0 &&
    age <= 86_400_000
  );
}
