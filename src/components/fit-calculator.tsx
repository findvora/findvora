"use client";
import { useState, type FormEvent, type ChangeEvent } from "react";
import { calculateFit, type Dimensions } from "@/features/cabinet-fit";
import { track } from "@/services/analytics";
const axes = ["Width", "Height", "Depth"] as const;
const labels = {
  fits: "Fits",
  "does-not-fit": "Does not fit",
  "additional-clearance-required": "Additional clearance required",
};

export function FitCalculator() {
  const [result, setResult] = useState<ReturnType<typeof calculateFit>>(null);
  const [unit, setUnit] = useState<"in" | "cm">("in");
  const [attempted, setAttempted] = useState(false);
  function clearResult() {
    setResult(null);
    setAttempted(false);
  }
  function changeUnit(event: ChangeEvent<HTMLSelectElement>) {
    const next = event.target.value === "cm" ? "cm" : "in";
    if (next === unit) return;
    for (const input of event.target.form?.querySelectorAll<HTMLInputElement>(
      'input[type="number"]',
    ) ?? []) {
      if (input.value && Number.isFinite(input.valueAsNumber)) {
        const converted =
          unit === "in"
            ? input.valueAsNumber * 2.54
            : input.valueAsNumber / 2.54;
        input.value = Number(converted.toPrecision(12)).toString();
      }
    }
    setUnit(next);
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const dimensions = (group: string) =>
      axes.map((axis) => Number(data.get(group + axis))) as Dimensions;
    const answer = calculateFit({
      cabinet: dimensions("Cabinet"),
      organizer: dimensions("Organizer"),
      clearance: dimensions("Clearance"),
      obstruction: data.has("obstruction"),
    });
    setAttempted(true);
    setResult(answer);
    if (answer) track({ name: "calculator_used", result: answer.status, unit });
  }
  function fields(group: string, legend: string) {
    return (
      <fieldset className="fit-step">
        <legend>{legend}</legend>
        <div className="fit-fields">
          {axes.map((axis) => (
            <label key={axis}>
              {group} {axis.toLowerCase()} ({unit})
              <input
                type="number"
                inputMode="decimal"
                name={group + axis}
                step="any"
                min="0"
                required={group !== "Clearance"}
              />
            </label>
          ))}
        </div>
      </fieldset>
    );
  }
  return (
    <form
      className="stack card"
      onSubmit={submit}
      onChange={clearResult}
      onReset={() => {
        setUnit("in");
        clearResult();
      }}
    >
      <label>
        Unit for all measurements{" "}
        <select
          value={unit}
          onChange={changeUnit}
          className="border rounded p-2"
        >
          <option value="in">Inches</option>
          <option value="cm">Centimeters</option>
        </select>
      </label>
      {fields("Cabinet", "1. Measure the cabinet")}
      {fields("Organizer", "2. Enter organizer dimensions")}
      <details className="fit-clearance">
        <summary>Extra clearance per axis (optional)</summary>
        {fields("Clearance", "Space needed to lift or slide out the organizer")}
      </details>
      <label>
        <input type="checkbox" name="obstruction" /> Plumbing or another
        obstruction occupies part of the cabinet.
      </label>
      <div className="editorial-actions fit-actions">
        <button className="button" type="submit">
          Check Fit
        </button>
        <button className="button secondary-button" type="reset">
          Reset
        </button>
      </div>
      <div role="status" aria-live="polite">
        {attempted && !result && (
          <p>Enter positive dimensions and nonnegative clearance.</p>
        )}
        {result && (
          <div className="fit-results stack">
            <h2>{labels[result.status]}</h2>
            <dl>
              {axes.map((axis, i) => (
                <div key={axis}>
                  <dt>{axis}</dt>
                  <dd
                    className={
                      result.spare[i] < -1e-8 ? "fit-warning" : undefined
                    }
                  >
                    {Math.abs(result.spare[i]).toLocaleString("en-US", {
                      maximumFractionDigits: 3,
                    })}{" "}
                    {unit} {result.spare[i] < -1e-8 ? "short" : "remaining"}
                  </dd>
                </div>
              ))}
            </dl>
            <p>
              Verify pipes, valves, hinges, and the door opening by hand. This
              check cannot guarantee fit around obstructions.
            </p>
          </div>
        )}
      </div>
    </form>
  );
}
