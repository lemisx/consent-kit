import type { ConsentPreferences, GoogleConsentState } from "./types.js";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function mapToGoogleConsent(
  prefs: ConsentPreferences,
): GoogleConsentState {
  return {
    security_storage: "granted",
    analytics_storage: prefs.analytics ? "granted" : "denied",
    ad_storage: prefs.marketing ? "granted" : "denied",
    ad_user_data: prefs.marketing ? "granted" : "denied",
    ad_personalization: prefs.marketing ? "granted" : "denied",
    functionality_storage: prefs.preferences ? "granted" : "denied",
    personalization_storage: prefs.preferences ? "granted" : "denied",
  };
}

function ensureGtag(): (...args: unknown[]) => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer!.push(args);
    };
  }
  return window.gtag;
}

/**
 * Sends Google Consent Mode v2 default denied state before tags fire.
 */
export function pushDefaultConsent(waitForUpdateMs = 500): void {
  if (typeof window === "undefined") return;
  const gtag = ensureGtag();
  gtag("consent", "default", {
    security_storage: "granted",
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    functionality_storage: "denied",
    personalization_storage: "denied",
    wait_for_update: waitForUpdateMs,
  });
}

/**
 * Updates Google Consent Mode v2 state and pushes a GTM trigger event.
 */
export function pushUpdateConsent(prefs: ConsentPreferences): void {
  if (typeof window === "undefined") return;
  const gtag = ensureGtag();
  const mapped = mapToGoogleConsent(prefs);
  gtag("consent", "update", mapped);
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "consent_kit_update",
    consent_kit: prefs,
    google_consent: mapped,
  });
}
