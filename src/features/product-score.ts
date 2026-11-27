import { z } from "zod";
export const defaultWeights = {
  demand: 25,
  competition: 20,
  commission: 20,
  content: 15,
  growth: 10,
  reputation: 5,
  stability: 5,
};
type Criterion = keyof typeof defaultWeights;
export const signalSchema = z.object({
  value: z.number().min(0).max(1),
  source: z.string().trim().min(1),
  date: z.iso.date(),
  confidence: z.enum(["low", "medium", "high"]),
  kind: z.enum(["observed", "estimate", "hypothesis"]),
});
export type Signal = z.infer<typeof signalSchema>;
export function scoreProduct(
  indicators: Partial<Record<Criterion, Signal>>,
  weights = defaultWeights,
) {
  const criteria = Object.keys(defaultWeights) as Criterion[];
  const max = criteria.reduce((sum, criterion) => sum + weights[criterion], 0);
  if (
    criteria.some(
      (criterion) =>
        !Number.isFinite(weights[criterion]) || weights[criterion] < 0,
    ) ||
    !Number.isFinite(max) ||
    max <= 0
  )
    throw new Error(
      "Weights must be finite, nonnegative and have a positive total.",
    );
  const signals = criteria
    .filter((criterion) => weights[criterion] > 0)
    .map((criterion) => ({
      criterion,
      evidence: signalSchema.safeParse(indicators[criterion]),
    }));
  const missing = signals
    .filter(
      ({ evidence }) =>
        !evidence.success ||
        evidence.data.kind === "hypothesis" ||
        evidence.data.confidence === "low",
    )
    .map(({ criterion }) => criterion);
  if (missing.length)
    return { status: "insufficient_data" as const, score: null, missing };
  const weighted = signals.reduce(
    (sum, { criterion, evidence }) =>
      evidence.success ? sum + evidence.data.value * weights[criterion] : sum,
    0,
  );
  const score = Math.round((100 * weighted) / max);
  return {
    status: score >= 80 ? "prioritize" : score >= 65 ? "test" : "low_priority",
    score,
    evidence: signals.map(({ criterion, evidence }) => ({
      criterion,
      ...evidence.data,
    })),
  };
}
