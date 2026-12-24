export type ConsentStatus = 'accepted' | 'essential' | null;

const CONSENT_STORAGE_KEY = 'skyfit_cookie_consent_v1';
const GA_MEASUREMENT_ID = ((import.meta as any).env?.VITE_GA_MEASUREMENT_ID as string | undefined)?.trim() || '';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function getStoredConsent(): ConsentStatus {
  try {
    const val = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === 'accepted' || val === 'essential') {
      return val;
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

export function setStoredConsent(status: 'accepted' | 'essential'): void {
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, status);
  } catch {
    // ignore storage errors
  }

  if (status === 'accepted') {
    initAnalytics();
  }
}

export function hasAnalyticsConsent(): boolean {
  return getStoredConsent() === 'accepted';
}

export function getMeasurementId(): string {
  return GA_MEASUREMENT_ID;
}

export function initAnalytics(): void {
  if (typeof window === 'undefined' || !GA_MEASUREMENT_ID || !hasAnalyticsConsent()) {
    return;
  }

  if (!document.getElementById('skyfit-gtag-script')) {
    const script = document.createElement('script');
    script.id = 'skyfit-gtag-script';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
    document.head.appendChild(script);
  }

  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID, {
      anonymize_ip: true,
      send_page_view: false,
    });
  }
}

export function trackPageView(pagePath: string, title: string): void {
  if (typeof window === 'undefined' || !hasAnalyticsConsent()) return;
  if (GA_MEASUREMENT_ID) {
    initAnalytics();
    window.gtag?.('event', 'page_view', {
      page_path: pagePath,
      page_title: title,
    });
  }
}

export function trackEvent(eventName: string, params?: Record<string, string | number | boolean>): void {
  if (typeof window === 'undefined' || !hasAnalyticsConsent()) return;
  if (GA_MEASUREMENT_ID) {
    initAnalytics();
    window.gtag?.('event', eventName, params || {});
  }
}
