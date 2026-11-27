import { readFile } from "node:fs/promises";
import { importResearch } from "../src/features/research.ts";
try {
  if (!process.argv[2])
    throw new Error(
      "Usage: node scripts/research-import.mjs <private-input.json>",
    );
  const rows = importResearch(
    JSON.parse(await readFile(process.argv[2], "utf8")),
  );
  console.log(JSON.stringify(rows, null, 2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
