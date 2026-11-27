import { buildCampaignUrl } from "../src/features/marketing.ts";
const [destination, utmSource, utmMedium, utmCampaign, utmContent] =
  process.argv.slice(2);
try {
  if (!destination)
    throw new Error(
      "Usage: node scripts/campaign-url.mjs <destination> <source> <medium> <campaign> [content]",
    );
  console.log(
    buildCampaignUrl(destination, {
      utmSource,
      utmMedium,
      utmCampaign,
      utmContent,
    }),
  );
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
