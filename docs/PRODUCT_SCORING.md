# Findvora Product Score

`src/features/product-score.ts` normalizes configurable nonnegative weights to a 100-point scale. Initial weights are demand 25, competitive opportunity 20, commission 20, content potential 15, growth 10, reputation 5 and stability 5. Use criterion values from zero to one, where one is a stronger commercial opportunity. Rounded totals of 80–100 prioritize, 65–79 test, and below 65 have low priority.

Every nonzero-weight criterion needs a dated source, confidence and evidence kind. Low-confidence signals and hypotheses do not complete a score. The result is `insufficient_data` when required evidence is missing. Estimates are labeled separately from observations. None of the ten pilot records has a score.

## Import research

Place your source data in ignored `.research/`. Use an array of US/USD observations following `researchRecordSchema`. Unknown fields such as reference price, rate, unit estimate and unavailable trend indicators use null.

```powershell
node scripts/research-import.mjs .research/incoming.json
```

The command validates and normalizes JSON to standard output. ASIN, market, and date must form a unique key. Store the reviewed output in private storage when needed. The website does not import research files into the build. CSV conversion and automated acquisition can be evaluated after the data is in regular use.
