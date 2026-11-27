import { z } from "zod";
const label = z.string().trim().min(1);
const optionalNumber = z.number().nonnegative().nullable();
const observation = z.object({
  indicator: label,
  value: label,
  source: label,
  observedAt: z.iso.date(),
  kind: z.enum(["observed", "estimate", "hypothesis"]),
  confidence: z.enum(["low", "medium", "high"]),
});
export const researchRecordSchema = z
  .object({
    asin: z.string().regex(/^[A-Z0-9]{10}$/),
    researchDate: z.iso.date(),
    market: z.literal("US"),
    demandIndicators: z.array(observation),
    searchTrend: observation.nullable(),
    keywordOpportunities: z.array(observation),
    seoCompetition: observation.nullable(),
    socialCompetition: observation.nullable(),
    referencePrice: optionalNumber,
    currency: z.literal("USD"),
    commissionRate: z.number().min(0).max(100).nullable(),
    estimatedCommissionPerSale: optionalNumber,
    seasonality: observation.nullable(),
    contentPotential: observation.nullable(),
    sources: z.array(label).min(1),
    confidence: z.enum(["low", "medium", "high"]),
    verificationStatus: z.enum(["pending", "verified", "rejected"]),
  })
  .strict();
export type ResearchRecord = z.infer<typeof researchRecordSchema>;
export function importResearch(input: unknown) {
  const rows = researchRecordSchema.array().parse(input);
  const keys = rows.map(({ asin, market, researchDate }) =>
    [asin, market, researchDate].join(":"),
  );
  if (new Set(keys).size !== rows.length)
    throw new Error("Duplicate ASIN, market and research date.");
  return rows;
}
