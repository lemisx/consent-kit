import {
  detectLocale,
  initConsentKit,
  LOCALES,
  mapToGoogleConsent,
  type BannerPosition,
  type ConsentKitConfig,
  type SupportedLocale,
  type ThemeMode,
} from "./index.js";

export { detectLocale, initConsentKit, LOCALES, mapToGoogleConsent };

// Zero-JS auto-init when loaded via <script src="consent-kit.min.js" data-auto-init ...>
if (typeof document !== "undefined") {
  const script = document.currentScript as HTMLScriptElement | null;
  if (script && script.hasAttribute("data-auto-init")) {
    const config: ConsentKitConfig = {};
    const locale = script.getAttribute("data-locale");
    if (locale === "en" || locale === "tr") {
      config.locale = locale as SupportedLocale;
    }
    const theme = script.getAttribute("data-theme");
    if (theme === "auto" || theme === "light" || theme === "dark") {
      config.theme = theme as ThemeMode;
    }
    const position = script.getAttribute("data-position");
    if (
      position === "bottom-left" ||
      position === "bottom-right" ||
      position === "bottom-bar"
    ) {
      config.position = position as BannerPosition;
    }
    const policyUrl = script.getAttribute("data-policy-url");
    if (policyUrl) config.policyUrl = policyUrl;
    const accentColor = script.getAttribute("data-accent");
    if (accentColor) config.accentColor = accentColor;
    const version = script.getAttribute("data-version");
    if (version) config.version = version;

    initConsentKit(config);
  }
}
