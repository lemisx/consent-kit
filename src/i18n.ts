import type { LocaleStrings, SupportedLocale } from "./types.js";

export const LOCALES: Record<SupportedLocale, LocaleStrings> = {
  en: {
    title: "We value your privacy",
    description:
      "We use cookies to improve your browsing experience, measure site traffic, and personalize content. You can accept all, reject non-essential cookies, or customize your choices.",
    policyLinkText: "Privacy Policy",
    acceptAll: "Accept all",
    rejectAll: "Reject all",
    manage: "Preferences",
    save: "Save preferences",
    close: "Close",
    modalTitle: "Cookie preferences",
    modalDescription:
      "Choose which cookie categories you allow. Strictly necessary cookies remain enabled so the site works properly.",
    alwaysActive: "Always active",
    categories: {
      necessary: {
        title: "Strictly Necessary",
        description:
          "Required for core site functionality, security, and saving your consent choices.",
      },
      analytics: {
        title: "Analytics",
        description:
          "Helps us understand how visitors interact with pages (Google Analytics / GA4).",
      },
      marketing: {
        title: "Marketing & Ads",
        description:
          "Used to measure ad performance and deliver relevant offers (Google Consent Mode v2).",
      },
      preferences: {
        title: "Preferences",
        description:
          "Remembers your language, theme, and interface settings.",
      },
    },
  },
  tr: {
    title: "Gizliliğinize önem veriyoruz",
    description:
      "Deneyiminizi iyileştirmek, site trafiğini ölçmek ve içerikleri kişiselleştirmek için çerezler kullanıyoruz. KVKK ve GDPR kapsamında tümünü kabul edebilir, zorunlu olmayanları reddedebilir veya tercihlerinizi yönetebilirsiniz.",
    policyLinkText: "Çerez ve KVKK Politikası",
    acceptAll: "Tümünü kabul et",
    rejectAll: "Reddet",
    manage: "Tercihler",
    save: "Tercihleri kaydet",
    close: "Kapat",
    modalTitle: "Çerez tercihleri",
    modalDescription:
      "İzin vermek istediğiniz çerez kategorilerini seçin. Zorunlu çerezler sitenin temel işlevleri için her zaman etkindir.",
    alwaysActive: "Her zaman aktif",
    categories: {
      necessary: {
        title: "Zorunlu Çerezler",
        description:
          "Sitenin temel işlevleri, güvenlik ve çerez tercihlerinizin saklanması için gereklidir.",
      },
      analytics: {
        title: "Analitik Çerezler",
        description:
          "Ziyaretçilerin siteyi nasıl kullandığını ölçmemize yardımcı olur (Google Analytics / GA4).",
      },
      marketing: {
        title: "Pazarlama ve Reklam",
        description:
          "Reklam performansını ölçmek ve ilgi alanınıza uygun içerikler sunmak için kullanılır (Consent Mode v2).",
      },
      preferences: {
        title: "İşlevsel Tercihler",
        description:
          "Dil, tema ve arayüz tercihlerinizi hatırlamak için kullanılır.",
      },
    },
  },
};

export function detectLocale(): SupportedLocale {
  if (typeof document !== "undefined") {
    const htmlLang = document.documentElement?.lang?.toLowerCase();
    if (htmlLang?.startsWith("tr")) return "tr";
    if (htmlLang?.startsWith("en")) return "en";
  }
  if (typeof navigator !== "undefined") {
    const navLang = navigator.language?.toLowerCase();
    if (navLang?.startsWith("tr")) return "tr";
  }
  return "en";
}

export function resolveLocaleStrings(
  locale?: SupportedLocale,
  overrides?: Partial<LocaleStrings>,
): LocaleStrings {
  const base = LOCALES[locale ?? detectLocale()];
  if (!overrides) return base;
  return {
    ...base,
    ...overrides,
    categories: {
      ...base.categories,
      ...overrides.categories,
    },
  };
}
