# consent-kit

[![npm version](https://img.shields.io/npm/v/@lemisx/consent-kit.svg)](https://www.npmjs.com/package/@lemisx/consent-kit)
[![CI](https://github.com/lemisx/consent-kit/actions/workflows/ci.yml/badge.svg)](https://github.com/lemisx/consent-kit/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)](./package.json)
[![Size](https://img.shields.io/badge/gzip-~5.7%20KB-brightgreen.svg)](#)

**Ultra-lightweight (~5.7 KB gzipped), zero-dependency cookie consent banner with native Google Consent Mode v2, GTM/GA4 integration, GDPR & KVKK compliance, Shadow DOM style isolation, and built-in EN/TR locales.**

> Türkçe kurulum ve KVKK rehberi: [docs/TR.md](./docs/TR.md)

---

## Why `consent-kit`?

Commercial CMPs (Cookiebot, OneTrust, Usercentrics) charge **$15–$200+/month** and ship **200–400 KB** of JavaScript that hurts **Core Web Vitals (LCP & INP)**. `consent-kit` gives you everything you actually need in **~5.7 KB gzipped**:

- **Native Google Consent Mode v2:** Automatically pushes `gtag('consent', 'default', { ...denied })` before tags fire, and updates all 7 official signals (`ad_storage`, `analytics_storage`, `ad_user_data`, `ad_personalization`, `functionality_storage`, `personalization_storage`, `security_storage`) plus a `consent_kit_update` `dataLayer` event for GTM.
- **GDPR & KVKK Ready (EN + TR Built-In):** Auto-detects `<html lang>` or browser language, supports policy versioning (bump `version` to re-prompt visitors), and stores consent timestamp + version.
- **Shadow DOM + Native `<dialog>`:** Completely isolated from host CSS (never breaks Tailwind/Bootstrap/WordPress themes), uses native accessible `<dialog>` modal with `Esc` and light-dismiss support, and respects `prefers-color-scheme` and `prefers-reduced-motion`.
- **Works Everywhere:** Drop in a single `<script>` tag (HTML/WordPress/Shopify) or `npm install @lemisx/consent-kit` (Next.js, React, Vue, Astro, Svelte).

---

## Quick Start

### Option 1: Single `<script>` Tag (Zero-JS Auto-Init — HTML / WordPress)

Place this **before** your Google Tag Manager / GA4 snippet in `<head>`:

```html
<script
  src="https://unpkg.com/@lemisx/consent-kit/dist/consent-kit.min.js"
  data-auto-init
  data-locale="en"
  data-theme="auto"
  data-position="bottom-right"
  data-policy-url="/privacy-policy"
></script>
```

Add a footer button anywhere on your site to let users reopen preferences:

```html
<button type="button" data-consent-kit-open>Cookie Preferences</button>
```

### Option 2: npm / ESM (Next.js, React, Astro, Vue, Vite)

```bash
npm install @lemisx/consent-kit
```

```ts
import { initConsentKit } from "@lemisx/consent-kit";

const consent = initConsentKit({
  locale: "en", // or "tr" (auto-detected if omitted)
  theme: "auto", // "auto" | "light" | "dark"
  position: "bottom-right", // "bottom-right" | "bottom-left" | "bottom-bar"
  version: "1.0",
  policyUrl: "/privacy-policy",
  gcm: true,
  onChange(preferences, source) {
    console.log("Consent updated:", source, preferences);
  },
});

// Programmatic controls:
// consent.openPreferences();
// consent.acceptAll();
// consent.rejectAll();
// consent.reset();
```

---

## Google Consent Mode v2 Signal Mapping

| `consent-kit` Category | Google Consent Mode v2 Signals |
|---|---|
| `necessary` *(always active)* | `security_storage: "granted"` |
| `analytics` | `analytics_storage` |
| `marketing` | `ad_storage`, `ad_user_data`, `ad_personalization` |
| `preferences` | `functionality_storage`, `personalization_storage` |

When the user saves choices, `consent-kit` also pushes to `window.dataLayer`:

```js
{
  event: "consent_kit_update",
  consent_kit: { necessary: true, analytics: true, marketing: false, preferences: false },
  google_consent: { ... }
}
```

Use `consent_kit_update` as a Custom Event trigger in Google Tag Manager to fire tags immediately after consent is granted.

---

## Configuration Options

| Option | Type | Default | Description |
|---|---|---|---|
| `locale` | `"en" \| "tr"` | auto-detect | UI language |
| `theme` | `"auto" \| "light" \| "dark"` | `"auto"` | Light/dark theme |
| `position` | `"bottom-right" \| "bottom-left" \| "bottom-bar"` | `"bottom-right"` | Banner placement |
| `version` | `string` | `"1.0"` | Increment to re-prompt visitors |
| `cookieName` | `string` | `"consent_kit"` | Cookie & storage key |
| `cookieDays` | `number` | `180` | Consent cookie lifetime |
| `policyUrl` | `string` | `undefined` | Privacy / KVKK policy link |
| `gcm` | `boolean` | `true` | Enable Google Consent Mode v2 |
| `waitForUpdateMs` | `number` | `500` | GCM `wait_for_update` window |
| `accentColor` | `string` | `#111827` | Primary button & focus color |
| `translations` | `Partial<LocaleStrings>` | `undefined` | Override any UI text |
| `onChange` | `(prefs, source) => void` | `undefined` | Callback on init & updates |

---

## Development & Demo

```bash
git clone https://github.com/lemisx/consent-kit.git
cd consent-kit
npm install
npm run check   # typecheck + eslint + vitest + tsc + esbuild bundle
```

Open [examples/demo.html](./examples/demo.html) in a browser after running `npm run build` to test the banner and inspect live `window.dataLayer` updates.

---

## Built by LemisX

Maintained by **[LemisX](https://lemisx.com)** — Software Engineering, AI Automation & Technical SEO/GEO Agency (creators of [Serproom](https://serproom.tech)).

Need custom Google Consent Mode v2, GTM/GA4 server-side tracking, or Core Web Vitals optimization for your site? Reach out via [lemisx.com](https://lemisx.com) or [Fiverr](https://www.fiverr.com/lemisx).

---

## License

MIT © [LemisX](./LICENSE)
