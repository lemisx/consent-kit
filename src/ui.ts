import type {
  BannerPosition,
  ConsentCategory,
  ConsentPreferences,
  LocaleStrings,
  ThemeMode,
} from "./types.js";

export interface ConsentUiCallbacks {
  onAcceptAll: () => void;
  onRejectAll: () => void;
  onSavePreferences: (prefs: ConsentPreferences) => void;
}

export interface ConsentUiOptions {
  strings: LocaleStrings;
  theme: ThemeMode;
  position: BannerPosition;
  policyUrl?: string;
  accentColor?: string;
  initialPreferences: ConsentPreferences;
  callbacks: ConsentUiCallbacks;
}

function buildStyles(
  theme: ThemeMode,
  position: BannerPosition,
  accentColor?: string,
): string {
  const accent = accentColor ?? "#111827";
  const darkAccent = accentColor ?? "#f9fafb";
  const darkAccentFg = accentColor ? "#ffffff" : "#111827";

  const positionCss =
    position === "bottom-bar"
      ? `left: 16px; right: 16px; bottom: 16px; max-width: 960px; margin-inline: auto;`
      : position === "bottom-left"
        ? `left: 16px; bottom: 16px; max-width: 420px; width: calc(100vw - 32px);`
        : `right: 16px; bottom: 16px; max-width: 420px; width: calc(100vw - 32px);`;

  const darkVars = `
    --ck-bg: #111827;
    --ck-fg: #f9fafb;
    --ck-muted: #9ca3af;
    --ck-border: #1f2937;
    --ck-surface: #1f2937;
    --ck-primary-bg: ${darkAccent};
    --ck-primary-fg: ${darkAccentFg};
    --ck-shadow: 0 20px 45px rgba(0, 0, 0, 0.45);
  `;

  const themeBlock =
    theme === "dark"
      ? `:host { ${darkVars} }`
      : theme === "auto"
        ? `@media (prefers-color-scheme: dark) { :host { ${darkVars} } }`
        : "";

  return `
    :host {
      --ck-bg: #ffffff;
      --ck-fg: #111827;
      --ck-muted: #4b5563;
      --ck-border: #e5e7eb;
      --ck-surface: #f9fafb;
      --ck-primary-bg: ${accent};
      --ck-primary-fg: #ffffff;
      --ck-radius: 14px;
      --ck-shadow: 0 18px 40px rgba(15, 23, 42, 0.14);
      font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color-scheme: ${theme === "auto" ? "light dark" : theme};
      all: initial;
    }

    ${themeBlock}

    *, *::before, *::after {
      box-sizing: border-box;
      font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }

    .ck-banner {
      position: fixed;
      ${positionCss}
      z-index: 2147483000;
      background: var(--ck-bg);
      color: var(--ck-fg);
      border: 1px solid var(--ck-border);
      border-radius: var(--ck-radius);
      box-shadow: var(--ck-shadow);
      padding: 18px 20px;
      font-size: 14px;
      line-height: 1.5;
    }

    .ck-banner[hidden] {
      display: none;
    }

    .ck-title {
      margin: 0 0 6px;
      font-size: 15px;
      font-weight: 650;
      color: var(--ck-fg);
    }

    .ck-desc {
      margin: 0 0 14px;
      font-size: 13px;
      color: var(--ck-muted);
    }

    .ck-link {
      color: var(--ck-fg);
      text-decoration: underline;
      text-underline-offset: 2px;
      font-weight: 500;
    }

    .ck-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
    }

    .ck-btn {
      appearance: none;
      border-radius: 9px;
      padding: 8px 13px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      border: 1px solid var(--ck-border);
      background: transparent;
      color: var(--ck-fg);
      transition: opacity 0.15s ease, background-color 0.15s ease;
    }

    .ck-btn:hover {
      background: var(--ck-surface);
    }

    .ck-btn:focus-visible,
    .ck-link:focus-visible,
    .ck-toggle input:focus-visible {
      outline: 2px solid var(--ck-primary-bg);
      outline-offset: 2px;
    }

    .ck-btn-primary {
      background: var(--ck-primary-bg);
      color: var(--ck-primary-fg);
      border-color: var(--ck-primary-bg);
    }

    .ck-btn-primary:hover {
      background: var(--ck-primary-bg);
      opacity: 0.9;
    }

    .ck-btn-ghost {
      border-color: transparent;
      color: var(--ck-muted);
    }

    dialog.ck-dialog {
      border: 1px solid var(--ck-border);
      border-radius: var(--ck-radius);
      background: var(--ck-bg);
      color: var(--ck-fg);
      box-shadow: var(--ck-shadow);
      padding: 0;
      width: min(520px, calc(100vw - 24px));
      max-height: calc(100vh - 32px);
      overflow: auto;
    }

    dialog.ck-dialog:modal {
      overscroll-behavior: contain;
    }

    dialog.ck-dialog::backdrop {
      background: rgba(15, 23, 42, 0.55);
      backdrop-filter: blur(2px);
      overflow: hidden;
      overscroll-behavior: contain;
    }

    .ck-modal-inner {
      padding: 20px 22px;
    }

    .ck-modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      margin-bottom: 8px;
    }

    .ck-modal-title {
      margin: 0;
      font-size: 17px;
      font-weight: 700;
    }

    .ck-close {
      appearance: none;
      border: 1px solid var(--ck-border);
      background: transparent;
      color: var(--ck-muted);
      border-radius: 8px;
      width: 30px;
      height: 30px;
      cursor: pointer;
      font-size: 16px;
      line-height: 1;
    }

    .ck-close:hover {
      background: var(--ck-surface);
      color: var(--ck-fg);
    }

    .ck-cat-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
      margin: 16px 0 18px;
    }

    .ck-cat {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 14px;
      padding: 12px 14px;
      border: 1px solid var(--ck-border);
      border-radius: 10px;
      background: var(--ck-surface);
    }

    .ck-cat-name {
      font-size: 14px;
      font-weight: 600;
      margin: 0 0 3px;
    }

    .ck-cat-desc {
      font-size: 12.5px;
      color: var(--ck-muted);
      margin: 0;
      line-height: 1.45;
    }

    .ck-badge {
      font-size: 11px;
      font-weight: 600;
      color: var(--ck-muted);
      white-space: nowrap;
      padding: 3px 8px;
      border-radius: 999px;
      border: 1px solid var(--ck-border);
    }

    .ck-toggle {
      display: inline-flex;
      align-items: center;
      cursor: pointer;
      flex-shrink: 0;
      margin-top: 2px;
    }

    .ck-toggle input {
      width: 18px;
      height: 18px;
      accent-color: var(--ck-primary-bg);
      cursor: pointer;
    }

    .ck-modal-footer {
      display: flex;
      justify-content: flex-end;
      flex-wrap: wrap;
      gap: 8px;
      border-top: 1px solid var(--ck-border);
      padding-top: 14px;
    }

    @media (prefers-reduced-motion: reduce) {
      .ck-btn {
        transition: none;
      }
    }
  `;
}

export class ConsentUi {
  private host: HTMLElement | null = null;
  private bannerEl: HTMLElement | null = null;
  private dialogEl: HTMLDialogElement | null = null;
  private checkboxes = new Map<Exclude<ConsentCategory, "necessary">, HTMLInputElement>();

  constructor(private readonly options: ConsentUiOptions) {}

  mount(showBannerInitially: boolean): void {
    if (typeof document === "undefined" || this.host) return;

    const host = document.createElement("div");
    host.id = "consent-kit-root";
    const shadow = host.attachShadow({ mode: "open" });

    const style = document.createElement("style");
    style.textContent = buildStyles(
      this.options.theme,
      this.options.position,
      this.options.accentColor,
    );
    shadow.appendChild(style);

    const { strings, policyUrl, callbacks } = this.options;

    // 1. Non-blocking Banner
    const banner = document.createElement("aside");
    banner.className = "ck-banner";
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-label", strings.title);
    banner.hidden = !showBannerInitially;

    const title = document.createElement("p");
    title.className = "ck-title";
    title.textContent = strings.title;

    const desc = document.createElement("p");
    desc.className = "ck-desc";
    desc.append(strings.description);
    if (policyUrl) {
      desc.append(" ");
      const link = document.createElement("a");
      link.className = "ck-link";
      link.href = policyUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = strings.policyLinkText;
      desc.appendChild(link);
    }

    const actions = document.createElement("div");
    actions.className = "ck-actions";

    const acceptBtn = document.createElement("button");
    acceptBtn.type = "button";
    acceptBtn.className = "ck-btn ck-btn-primary";
    acceptBtn.textContent = strings.acceptAll;
    acceptBtn.addEventListener("click", () => {
      callbacks.onAcceptAll();
      this.hideBanner();
    });

    const rejectBtn = document.createElement("button");
    rejectBtn.type = "button";
    rejectBtn.className = "ck-btn";
    rejectBtn.textContent = strings.rejectAll;
    rejectBtn.addEventListener("click", () => {
      callbacks.onRejectAll();
      this.hideBanner();
    });

    const manageBtn = document.createElement("button");
    manageBtn.type = "button";
    manageBtn.className = "ck-btn ck-btn-ghost";
    manageBtn.textContent = strings.manage;
    manageBtn.addEventListener("click", () => this.openModal());

    actions.append(acceptBtn, rejectBtn, manageBtn);
    banner.append(title, desc, actions);
    shadow.appendChild(banner);

    // 2. Native <dialog> Preferences Modal
    const dialog = document.createElement("dialog");
    dialog.className = "ck-dialog";
    dialog.setAttribute("aria-labelledby", "ck-modal-title");
    dialog.setAttribute("closedby", "any");

    const inner = document.createElement("div");
    inner.className = "ck-modal-inner";

    const header = document.createElement("div");
    header.className = "ck-modal-header";

    const modalTitle = document.createElement("h1");
    modalTitle.id = "ck-modal-title";
    modalTitle.className = "ck-modal-title";
    modalTitle.textContent = strings.modalTitle;

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "ck-close";
    closeBtn.setAttribute("aria-label", strings.close);
    closeBtn.textContent = "×";
    closeBtn.addEventListener("click", () => dialog.close());

    header.append(modalTitle, closeBtn);

    const modalDesc = document.createElement("p");
    modalDesc.className = "ck-desc";
    modalDesc.textContent = strings.modalDescription;

    const catList = document.createElement("div");
    catList.className = "ck-cat-list";

    const orderedCategories: ConsentCategory[] = [
      "necessary",
      "analytics",
      "marketing",
      "preferences",
    ];

    for (const cat of orderedCategories) {
      const row = document.createElement("div");
      row.className = "ck-cat";

      const info = document.createElement("div");
      const catName = document.createElement("p");
      catName.className = "ck-cat-name";
      catName.textContent = strings.categories[cat].title;

      const catDesc = document.createElement("p");
      catDesc.className = "ck-cat-desc";
      catDesc.textContent = strings.categories[cat].description;
      info.append(catName, catDesc);

      row.appendChild(info);

      if (cat === "necessary") {
        const badge = document.createElement("span");
        badge.className = "ck-badge";
        badge.textContent = strings.alwaysActive;
        row.appendChild(badge);
      } else {
        const label = document.createElement("label");
        label.className = "ck-toggle";
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = this.options.initialPreferences[cat];
        checkbox.setAttribute("aria-label", strings.categories[cat].title);
        this.checkboxes.set(cat, checkbox);
        label.appendChild(checkbox);
        row.appendChild(label);
      }

      catList.appendChild(row);
    }

    const footer = document.createElement("div");
    footer.className = "ck-modal-footer";

    const modalReject = document.createElement("button");
    modalReject.type = "button";
    modalReject.className = "ck-btn";
    modalReject.textContent = strings.rejectAll;
    modalReject.addEventListener("click", () => {
      callbacks.onRejectAll();
      this.hideBanner();
      dialog.close();
    });

    const modalSave = document.createElement("button");
    modalSave.type = "button";
    modalSave.className = "ck-btn ck-btn-primary";
    modalSave.textContent = strings.save;
    modalSave.autofocus = true;
    modalSave.addEventListener("click", () => {
      const prefs: ConsentPreferences = {
        necessary: true,
        analytics: this.checkboxes.get("analytics")?.checked ?? false,
        marketing: this.checkboxes.get("marketing")?.checked ?? false,
        preferences: this.checkboxes.get("preferences")?.checked ?? false,
      };
      callbacks.onSavePreferences(prefs);
      this.hideBanner();
      dialog.close();
    });

    footer.append(modalReject, modalSave);
    inner.append(header, modalDesc, catList, footer);
    dialog.appendChild(inner);

    // Fallback light-dismiss for browsers without native dialog.closedBy (e.g. Safari)
    if (
      typeof HTMLDialogElement !== "undefined" &&
      !("closedBy" in HTMLDialogElement.prototype)
    ) {
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (e) => {
        pressedOutside = isOutside(e);
      });
      dialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
      });
    }

    shadow.appendChild(dialog);
    document.body.appendChild(host);

    this.host = host;
    this.bannerEl = banner;
    this.dialogEl = dialog;
  }

  syncPreferences(prefs: ConsentPreferences): void {
    const analytics = this.checkboxes.get("analytics");
    const marketing = this.checkboxes.get("marketing");
    const preferences = this.checkboxes.get("preferences");
    if (analytics) analytics.checked = prefs.analytics;
    if (marketing) marketing.checked = prefs.marketing;
    if (preferences) preferences.checked = prefs.preferences;
  }

  showBanner(): void {
    if (this.bannerEl) this.bannerEl.hidden = false;
  }

  hideBanner(): void {
    if (this.bannerEl) this.bannerEl.hidden = true;
  }

  openModal(): void {
    if (!this.dialogEl) return;
    if (typeof this.dialogEl.showModal === "function") {
      if (!this.dialogEl.open) this.dialogEl.showModal();
    } else {
      this.dialogEl.setAttribute("open", "");
    }
  }

  destroy(): void {
    this.host?.remove();
    this.host = null;
    this.bannerEl = null;
    this.dialogEl = null;
    this.checkboxes.clear();
  }
}
