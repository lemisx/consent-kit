import {
  mapToGoogleConsent,
  pushDefaultConsent,
  pushUpdateConsent,
} from "./consent-mode.js";
import { detectLocale, LOCALES, resolveLocaleStrings } from "./i18n.js";
import {
  clearStoredConsent,
  readStoredConsent,
  writeStoredConsent,
} from "./storage.js";
import type { ConsentKitConfig, ConsentPreferences } from "./types.js";
import { ConsentUi } from "./ui.js";

export { detectLocale, LOCALES, mapToGoogleConsent };
export type {
  BannerPosition,
  ConsentCategory,
  ConsentKitConfig,
  ConsentPreferences,
  ConsentSignal,
  GoogleConsentState,
  LocaleStrings,
  StoredConsent,
  SupportedLocale,
  ThemeMode,
} from "./types.js";

const DEFAULT_DENIED: ConsentPreferences = {
  necessary: true,
  analytics: false,
  marketing: false,
  preferences: false,
};

const ALL_GRANTED: ConsentPreferences = {
  necessary: true,
  analytics: true,
  marketing: true,
  preferences: true,
};

export interface ConsentKitInstance {
  getPreferences(): ConsentPreferences | null;
  acceptAll(): ConsentPreferences;
  rejectAll(): ConsentPreferences;
  setPreferences(
    partial: Partial<Omit<ConsentPreferences, "necessary">>,
  ): ConsentPreferences;
  openPreferences(): void;
  reset(): void;
  destroy(): void;
}

export function initConsentKit(
  config: ConsentKitConfig = {},
): ConsentKitInstance {
  const version = config.version ?? "1.0";
  const cookieName = config.cookieName ?? "consent_kit";
  const cookieDays = config.cookieDays ?? 180;
  const gcmEnabled = config.gcm ?? true;
  const waitForUpdateMs = config.waitForUpdateMs ?? 500;
  const theme = config.theme ?? "auto";
  const position = config.position ?? "bottom-right";

  // 1. Push Google Consent Mode v2 default denied state immediately
  if (gcmEnabled) {
    pushDefaultConsent(waitForUpdateMs);
  }

  // 2. Check existing stored consent for current version
  const stored = readStoredConsent(cookieName, version);
  let currentPreferences: ConsentPreferences | null = stored
    ? stored.preferences
    : null;

  if (currentPreferences) {
    if (gcmEnabled) {
      pushUpdateConsent(currentPreferences);
    }
    config.onChange?.(currentPreferences, "init");
  }

  const applyUserPreferences = (
    prefs: ConsentPreferences,
  ): ConsentPreferences => {
    const saved = writeStoredConsent(cookieName, version, prefs, cookieDays);
    currentPreferences = saved.preferences;
    ui.syncPreferences(currentPreferences);
    if (gcmEnabled) {
      pushUpdateConsent(currentPreferences);
    }
    config.onChange?.(currentPreferences, "user");
    return currentPreferences;
  };

  const strings = resolveLocaleStrings(config.locale, config.translations);
  const ui = new ConsentUi({
    strings,
    theme,
    position,
    policyUrl: config.policyUrl,
    accentColor: config.accentColor,
    initialPreferences: currentPreferences ?? DEFAULT_DENIED,
    callbacks: {
      onAcceptAll: () => applyUserPreferences(ALL_GRANTED),
      onRejectAll: () => applyUserPreferences(DEFAULT_DENIED),
      onSavePreferences: (prefs) => applyUserPreferences(prefs),
    },
  });

  const mountWhenReady = () => {
    ui.mount(!currentPreferences);
  };

  if (typeof document !== "undefined") {
    if (document.body) {
      mountWhenReady();
    } else {
      document.addEventListener("DOMContentLoaded", mountWhenReady, {
        once: true,
      });
    }
  }

  // Declarative footer button trigger: <button data-consent-kit-open>Cookie Settings</button>
  const handleTriggerClick = (event: Event) => {
    const target = event.target as Element | null;
    if (target?.closest?.("[data-consent-kit-open]")) {
      ui.openModal();
    }
  };
  if (typeof document !== "undefined") {
    document.addEventListener("click", handleTriggerClick);
  }

  return {
    getPreferences() {
      return currentPreferences ? { ...currentPreferences } : null;
    },
    acceptAll() {
      const prefs = applyUserPreferences(ALL_GRANTED);
      ui.hideBanner();
      return prefs;
    },
    rejectAll() {
      const prefs = applyUserPreferences(DEFAULT_DENIED);
      ui.hideBanner();
      return prefs;
    },
    setPreferences(partial) {
      const prefs = applyUserPreferences({
        necessary: true,
        analytics: Boolean(partial.analytics),
        marketing: Boolean(partial.marketing),
        preferences: Boolean(partial.preferences),
      });
      ui.hideBanner();
      return prefs;
    },
    openPreferences() {
      ui.openModal();
    },
    reset() {
      clearStoredConsent(cookieName);
      currentPreferences = null;
      ui.syncPreferences(DEFAULT_DENIED);
      if (gcmEnabled) {
        pushUpdateConsent(DEFAULT_DENIED);
      }
      ui.showBanner();
    },
    destroy() {
      if (typeof document !== "undefined") {
        document.removeEventListener("click", handleTriggerClick);
      }
      ui.destroy();
    },
  };
}
