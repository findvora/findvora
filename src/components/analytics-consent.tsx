"use client";
import { useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import {
  configureAnalytics,
  consentKey,
  subscribeConsent,
  track,
} from "@/services/analytics";

const measurementId = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID ?? "";
function readConsent() {
  try {
    return localStorage.getItem(consentKey) ?? "";
  } catch {
    return "";
  }
}
function choose(value: "granted" | "denied") {
  try {
    localStorage.setItem(consentKey, value);
  } catch {}
  if (value === "denied") configureAnalytics(measurementId, false);
  window.dispatchEvent(new Event(consentKey));
}
export function AnalyticsConsent() {
  const choice = useSyncExternalStore(subscribeConsent, readConsent, () => "");
  const path = usePathname();
  useEffect(() => {
    if (choice === "granted") track({ name: "page_view" });
    else configureAnalytics(measurementId, false);
  }, [choice, path]);
  if (!/^G-[A-Z0-9]+$/.test(measurementId)) return null;
  return (
    <details className="disclosure">
      <summary>
        Analytics preferences
        {choice ? ` (${choice === "granted" ? "on" : "off"})` : ""}
      </summary>
      <p>
        Allow optional audience measurement. This choice can be changed at any
        time.
      </p>
      <button
        className="button"
        type="button"
        onClick={() => choose("granted")}
      >
        Allow Analytics
      </button>{" "}
      <button className="button" type="button" onClick={() => choose("denied")}>
        Keep Analytics Off
      </button>
    </details>
  );
}
