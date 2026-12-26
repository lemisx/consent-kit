import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  initConsentKit,
  mapToGoogleConsent,
  type ConsentKitInstance,
} from "../src/index.js";

describe("consent-kit", () => {
  let instance: ConsentKitInstance | null = null;

  beforeEach(() => {
    instance?.destroy();
    instance = null;
    document.body.innerHTML = "";
    document.cookie = "consent_kit=; Path=/; Max-Age=0";
    window.localStorage?.clear?.();
    window.dataLayer = undefined;
    window.gtag = undefined;
  });

  it("maps preferences to all 7 Google Consent Mode v2 signals", () => {
    expect(
      mapToGoogleConsent({
        necessary: true,
        analytics: true,
        marketing: false,
        preferences: true,
      }),
    ).toEqual({
      security_storage: "granted",
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      functionality_storage: "granted",
      personalization_storage: "granted",
    });
  });

  it("pushes default denied GCM v2 state on init and shows Shadow DOM banner", () => {
    instance = initConsentKit({ locale: "en", gcm: true });

    expect(instance.getPreferences()).toBeNull();
    expect(Array.isArray(window.dataLayer)).toBe(true);
    const firstCall = window.dataLayer?.[0] as unknown[];
    expect(firstCall?.[0]).toBe("consent");
    expect(firstCall?.[1]).toBe("default");
    expect((firstCall?.[2] as Record<string, unknown>).analytics_storage).toBe(
      "denied",
    );

    const host = document.getElementById("consent-kit-root");
    expect(host).not.toBeNull();
    const banner = host?.shadowRoot?.querySelector(".ck-banner") as HTMLElement | null;
    expect(banner?.hidden).toBe(false);
  });

  it("persists preferences on acceptAll, pushes GCM update, and hides banner", () => {
    const onChange = vi.fn();
    instance = initConsentKit({ locale: "tr", onChange });

    const prefs = instance.acceptAll();
    expect(prefs).toEqual({
      necessary: true,
      analytics: true,
      marketing: true,
      preferences: true,
    });
    expect(onChange).toHaveBeenCalledWith(prefs, "user");

    const host = document.getElementById("consent-kit-root");
    const banner = host?.shadowRoot?.querySelector(".ck-banner") as HTMLElement | null;
    expect(banner?.hidden).toBe(true);

    // Verify dataLayer received update event
    const hasCustomEvent = window.dataLayer?.some(
      (entry) =>
        typeof entry === "object" &&
        entry !== null &&
        (entry as Record<string, unknown>).event === "consent_kit_update",
    );
    expect(hasCustomEvent).toBe(true);

    // Re-init with same version should remember preferences and keep banner hidden
    instance.destroy();
    instance = initConsentKit({ locale: "tr" });
    expect(instance.getPreferences()?.analytics).toBe(true);
    const banner2 = document
      .getElementById("consent-kit-root")
      ?.shadowRoot?.querySelector(".ck-banner") as HTMLElement | null;
    expect(banner2?.hidden).toBe(true);
  });

  it("re-prompts visitors when policy version changes and supports reset()", () => {
    instance = initConsentKit({ version: "1.0" });
    instance.setPreferences({ analytics: true, marketing: false, preferences: false });
    instance.destroy();

    // Version bump to 2.0 invalidates old stored consent
    instance = initConsentKit({ version: "2.0" });
    expect(instance.getPreferences()).toBeNull();

    instance.acceptAll();
    expect(instance.getPreferences()?.marketing).toBe(true);

    instance.reset();
    expect(instance.getPreferences()).toBeNull();
    const banner = document
      .getElementById("consent-kit-root")
      ?.shadowRoot?.querySelector(".ck-banner") as HTMLElement | null;
    expect(banner?.hidden).toBe(false);
  });
});
