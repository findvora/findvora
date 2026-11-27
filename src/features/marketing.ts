import { z } from "zod";
export const officialCampaignOrigin = "https://shopfindvora.com";

function isCleanDestination(url: URL) {
  return (
    url.origin === officialCampaignOrigin &&
    !url.username &&
    !url.password &&
    /^\/(?:[a-z0-9-]+\/)*$/.test(url.pathname) &&
    !url.search &&
    !url.hash
  );
}
const campaignValue = z
  .string()
  .min(1)
  .max(80)
  .regex(/^[a-zA-Z0-9_-]+$/);
export const utmSchema = z.object({
  utmSource: campaignValue,
  utmMedium: campaignValue,
  utmCampaign: campaignValue,
  utmContent: campaignValue.optional(),
});
export const campaignSchema = utmSchema.extend({
  campaignId: campaignValue,
  platform: z.enum(["pinterest", "instagram", "tiktok", "youtube", "other"]),
  contentId: campaignValue,
  destinationUrl: z
    .url()
    .refine(
      (value) => URL.canParse(value) && isCleanDestination(new URL(value)),
    ),
  status: z.enum(["draft", "ready", "published", "archived"]),
  createdAt: z.iso.datetime(),
  publishedAt: z.iso.datetime().nullable(),
});
export type Campaign = z.infer<typeof campaignSchema>;

export function buildCampaignUrl(destination: string, input: unknown) {
  const fields = utmSchema.parse(input);
  const url = new URL(destination, officialCampaignOrigin);
  if (!isCleanDestination(url))
    throw new Error("Use a clean Findvora page URL ending with a slash.");
  url.searchParams.set("utm_source", fields.utmSource);
  url.searchParams.set("utm_medium", fields.utmMedium);
  url.searchParams.set("utm_campaign", fields.utmCampaign);
  if (fields.utmContent) url.searchParams.set("utm_content", fields.utmContent);
  return url.href;
}
