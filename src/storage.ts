import type { ConsentPreferences, StoredConsent } from "./types.js";

function isValidStoredConsent(value: unknown): value is StoredConsent {
  if (!value || typeof value !== "object") return false;
  const v = value as Record<string, unknown>;
  if (typeof v.version !== "string" || typeof v.timestamp !== "string") {
    return false;
  }
  const prefs = v.preferences as Record<string, unknown> | undefined;
  if (!prefs || typeof prefs !== "object") return false;
  return (
    prefs.necessary === true &&
    typeof prefs.analytics === "boolean" &&
    typeof prefs.marketing === "boolean" &&
    typeof prefs.preferences === "boolean"
  );
}

export function readStoredConsent(
  cookieName: string,
  expectedVersion: string,
): StoredConsent | null {
  if (typeof document === "undefined") return null;

  // 1. Try cookie first
  const cookies = document.cookie ? document.cookie.split(";") : [];
  for (const raw of cookies) {
    const idx = raw.indexOf("=");
    if (idx === -1) continue;
    const key = raw.slice(0, idx).trim();
    if (key === cookieName) {
      const val = raw.slice(idx + 1).trim();
      try {
        const parsed: unknown = JSON.parse(decodeURIComponent(val));
        if (isValidStoredConsent(parsed) && parsed.version === expectedVersion) {
          return parsed;
        }
      } catch {
        // ignore malformed cookie
      }
    }
  }

  // 2. Fallback to localStorage (helpful on file:// or strict iframe contexts)
  try {
    const ls = window.localStorage.getItem(cookieName);
    if (ls) {
      const parsed: unknown = JSON.parse(ls);
      if (isValidStoredConsent(parsed) && parsed.version === expectedVersion) {
        return parsed;
      }
    }
  } catch {
    // storage may be blocked
  }

  return null;
}

export function writeStoredConsent(
  cookieName: string,
  version: string,
  preferences: ConsentPreferences,
  cookieDays: number,
): StoredConsent {
  const payload: StoredConsent = {
    version,
    timestamp: new Date().toISOString(),
    preferences: {
      necessary: true,
      analytics: Boolean(preferences.analytics),
      marketing: Boolean(preferences.marketing),
      preferences: Boolean(preferences.preferences),
    },
  };

  if (typeof document !== "undefined") {
    const encoded = encodeURIComponent(JSON.stringify(payload));
    const maxAge = Math.max(1, Math.round(cookieDays * 86_400));
    const secure =
      typeof window !== "undefined" && window.location?.protocol === "https:"
        ? "; Secure"
        : "";
    document.cookie = `${cookieName}=${encoded}; Path=/; Max-Age=${maxAge}; SameSite=Lax${secure}`;
  }

  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(cookieName, JSON.stringify(payload));
    }
  } catch {
    // ignore storage errors
  }

  return payload;
}

export function clearStoredConsent(cookieName: string): void {
  if (typeof document !== "undefined") {
    document.cookie = `${cookieName}=; Path=/; Max-Age=0; SameSite=Lax`;
  }
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.removeItem(cookieName);
    }
  } catch {
    // ignore
  }
}
