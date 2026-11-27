export type Dimensions = [number, number, number];
type FitStatus = "fits" | "does-not-fit" | "additional-clearance-required";
export type FitInput = {
  cabinet: Dimensions;
  organizer: Dimensions;
  clearance: Dimensions;
  obstruction: boolean;
};
export function calculateFit({
  cabinet,
  organizer,
  clearance,
  obstruction,
}: FitInput) {
  if (
    [...cabinet, ...organizer].some((n) => !Number.isFinite(n) || n <= 0) ||
    clearance.some((n) => !Number.isFinite(n) || n < 0)
  )
    return null;
  const spare = cabinet.map((size, index) => size - organizer[index]);
  const tolerance = 1e-8;
  const status: FitStatus = spare.some((amount) => amount < -tolerance)
    ? "does-not-fit"
    : obstruction ||
        spare.some((amount, index) => amount < clearance[index] - tolerance)
      ? "additional-clearance-required"
      : "fits";
  return { status, spare };
}
