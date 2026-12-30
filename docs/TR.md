# consent-kit — Türkçe Kurulum & KVKK Rehberi

**KVKK, GDPR ve Google Consent Mode v2 (GTM / GA4 / Google Ads) uyumlu, sıfır bağımlılıklı ve yalnızca ~5.7 KB gzip boyutunda açık kaynak çerez onay bandı.**

## Neden `consent-kit`?

- **Google Consent Mode v2 Tam Destek:** Sayfa yüklenirken otomatik `denied` varsayılan sinyalini gönderir; kullanıcı onay verdiğinde 7 resmi Google sinyalini günceller ve GTM için `consent_kit_update` event'i fırlatır.
- **KVKK & GDPR Uyumlu:** Yerleşik Türkçe ve İngilizce arayüz, *"Tümünü kabul et"*, *"Reddet"*, *"Tercihler"* modalı ve politika versiyon takibi.
- **Core Web Vitals Dostu:** Ticari çerez araçları gibi 300 KB yük bindirmez; Shadow DOM ile sitenizin CSS'ini bozmaz, LCP/CLS/INP skorlarını korur.

## 1 Dakikada Kurulum (HTML / WordPress)

GTM/GA4 kodunuzdan **önce** `<head>` içine ekleyin:

```html
<script
  src="https://unpkg.com/@lemisx/consent-kit/dist/consent-kit.min.js"
  data-auto-init
  data-locale="tr"
  data-theme="auto"
  data-position="bottom-right"
  data-policy-url="/kvkk-cerez-politikasi"
></script>
```

Footer'a kullanıcının tercihini sonradan değiştirebilmesi için tek bir buton ekleyin:

```html
<button type="button" data-consent-kit-open>Çerez Tercihleri</button>
```

## Next.js / React / Vue Kullanımı

```bash
npm install @lemisx/consent-kit
```

```ts
import { initConsentKit } from "@lemisx/consent-kit";

initConsentKit({
  locale: "tr",
  theme: "auto",
  policyUrl: "/kvkk-cerez-politikasi",
  version: "1.0",
});
```
