/** Paid-media event taxonomy — Meta Pixel + GA4 share the same names. */

export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() || "";
export const GA4_ID = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID?.trim() || "";

export type DownloadPlatform = "windows" | "android";
export type DownloadSurface = "primary" | "mirror" | "home";

export type TrackPayload = {
  content_name: string;
  content_category: "desktop_installer" | "android_apk";
  content_type: "product";
  platform: DownloadPlatform;
  surface: DownloadSurface;
  value?: number;
  currency?: string;
};

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function newEventId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `sh_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export function trackPageView(): void {
  if (typeof window === "undefined") return;
  window.fbq?.("track", "PageView");
  window.gtag?.("event", "page_view");
}

/** Primary conversion: someone starts a SparkHire download. */
export function trackDownload(payload: TrackPayload, eventId = newEventId()): string {
  if (typeof window === "undefined") return eventId;

  window.fbq?.(
    "track",
    "Lead",
    {
      content_name: payload.content_name,
      content_category: payload.content_category,
      content_type: payload.content_type,
      value: payload.value ?? 1,
      currency: payload.currency ?? "USD",
    },
    { eventID: eventId },
  );

  window.fbq?.(
    "trackCustom",
    "DownloadClick",
    {
      platform: payload.platform,
      surface: payload.surface,
      content_name: payload.content_name,
    },
    { eventID: `${eventId}_dl` },
  );

  window.gtag?.("event", "generate_lead", {
    event_id: eventId,
    currency: payload.currency ?? "USD",
    value: payload.value ?? 1,
    platform: payload.platform,
    surface: payload.surface,
    content_name: payload.content_name,
  });

  window.gtag?.("event", "download_click", {
    event_id: eventId,
    platform: payload.platform,
    surface: payload.surface,
    content_name: payload.content_name,
  });

  return eventId;
}
