export type ConsentCategory =
  | "necessary"
  | "analytics"
  | "marketing"
  | "preferences";

export interface ConsentPreferences {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  preferences: boolean;
}

export interface StoredConsent {
  version: string;
  timestamp: string;
  preferences: ConsentPreferences;
}

export type ConsentSignal = "granted" | "denied";

export interface GoogleConsentState {
  security_storage: ConsentSignal;
  analytics_storage: ConsentSignal;
  ad_storage: ConsentSignal;
  ad_user_data: ConsentSignal;
  ad_personalization: ConsentSignal;
  functionality_storage: ConsentSignal;
  personalization_storage: ConsentSignal;
}

export interface LocaleStrings {
  title: string;
  description: string;
  policyLinkText: string;
  acceptAll: string;
  rejectAll: string;
  manage: string;
  save: string;
  close: string;
  modalTitle: string;
  modalDescription: string;
  alwaysActive: string;
  categories: Record<
    ConsentCategory,
    { title: string; description: string }
  >;
}

export type SupportedLocale = "en" | "tr";
export type ThemeMode = "auto" | "light" | "dark";
export type BannerPosition = "bottom-left" | "bottom-right" | "bottom-bar";

export interface ConsentKitConfig {
  /** UI language ("en" or "tr"). Auto-detected from <html lang> / navigator if omitted. */
  locale?: SupportedLocale;
  /** Visual theme ("auto" follows prefers-color-scheme). Default: "auto" */
  theme?: ThemeMode;
  /** Banner placement on screen. Default: "bottom-right" */
  position?: BannerPosition;
  /** Policy version. Increment to re-prompt existing visitors. Default: "1.0" */
  version?: string;
  /** Cookie/storage key name. Default: "consent_kit" */
  cookieName?: string;
  /** Cookie lifetime in days. Default: 180 */
  cookieDays?: number;
  /** Optional Privacy / KVKK policy URL */
  policyUrl?: string;
  /** Enable Google Consent Mode v2 & dataLayer events. Default: true */
  gcm?: boolean;
  /** wait_for_update value (ms) for Google Consent Mode v2. Default: 500 */
  waitForUpdateMs?: number;
  /** Custom primary accent color (CSS color value). Default: "#111827" / "#2563eb" */
  accentColor?: string;
  /** Override any UI copy */
  translations?: Partial<LocaleStrings>;
  /** Callback fired on initial load (if stored) and whenever user updates consent */
  onChange?: (preferences: ConsentPreferences, source: "init" | "user") => void;
}
