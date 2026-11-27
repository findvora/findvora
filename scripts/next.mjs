import { createRequire } from "node:module";

process.env.NEXT_TELEMETRY_DISABLED = "1";
if (
  process.argv[2] === "build" &&
  process.env.WORKERS_CI === "1" &&
  process.env.WORKERS_CI_BRANCH === "main"
) {
  process.env.NEXT_PUBLIC_SITE_URL ||= "https://shopfindvora.com";
  process.env.NEXT_PUBLIC_AFFILIATES_ENABLED ??= "true";
  process.env.NEXT_PUBLIC_AMAZON_ASSOCIATES_ACTIVE ??= "true";
}
createRequire(import.meta.url)("next/dist/bin/next");
