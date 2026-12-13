/**
 * Detecção de instalação do PWA — utilitários puros compartilhados entre o
 * prompt flutuante (InstallPrompt) e a seção inline do hub.
 *
 * Só podem ser chamados no cliente (usam `window`, `document` e `navigator`).
 */

export type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

export const NEVER_KEY = "pwa-install-never";
export const SNOOZE_KEY = "pwa-install-snoozed-at";
export const INSTALLED_KEY = "pwa-installed";
export const SNOOZE_MS = 7 * 24 * 60 * 60 * 1000;
export const MANUAL_GRACE_MS = 2500;

export type InstallHint = "ios" | "webview" | "dev" | "android";

export function safeGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function safeSet(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // armazenamento indisponível — ignora
  }
}

export function isStandaloneDisplay(): boolean {
  const modes = ["standalone", "fullscreen", "minimal-ui", "window-controls-overlay"];
  return modes.some((mode) => window.matchMedia(`(display-mode: ${mode})`).matches);
}

export function isIosStandalone(): boolean {
  return (window.navigator as unknown as { standalone?: boolean }).standalone === true;
}

export function isLaunchedFromHomeScreen(): boolean {
  if (document.referrer.startsWith("android-app://")) return true;
  const params = new URLSearchParams(window.location.search);
  const source = params.get("source");
  if (source === "pwa" || source === "pwa-shortcut") return true;
  return safeGet(INSTALLED_KEY) === "1";
}

export function isInstalled(): boolean {
  return isStandaloneDisplay() || isIosStandalone() || isLaunchedFromHomeScreen();
}

export function isIos(ua: string): boolean {
  return /iphone|ipad|ipod/i.test(ua);
}

export function isAndroid(ua: string): boolean {
  return /android/i.test(ua);
}

export function isWebView(ua: string): boolean {
  if (/;\s*wv\)/i.test(ua) || /\bWebView\b/i.test(ua)) return true;
  if ("Android" in window) return true;
  // WebView Android clássico: tem Version/ mas não Chrome/
  return isAndroid(ua) && /Version\/\d/i.test(ua) && !/Chrome\/\d/i.test(ua);
}

export function isLocalhost(): boolean {
  const host = window.location.hostname;
  return host === "localhost" || host === "127.0.0.1" || host === "[::1]";
}

/** Escolhe o aviso manual quando o navegador não oferece `beforeinstallprompt`. */
export function resolveManualHint(ua: string): InstallHint | null {
  if (isWebView(ua)) return "webview";
  if (isAndroid(ua)) return isLocalhost() ? "dev" : "android";
  return null;
}
