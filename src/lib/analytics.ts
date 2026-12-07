"use client";

export type AnalyticsEventName =
  | "cta_clicked"
  | "enquiry_started"
  | "enquiry_submitted"
  | "consultation_booked"
  | "brochure_downloaded"
  | "outbound_social_clicked"
  | "whatsapp_clicked"
  | "hero_video_played";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function getAnalyticsConsent(): "accepted" | "declined" | null {
  if (typeof window === "undefined") return null;
  try {
    const val = window.localStorage.getItem("pbo_cookie_consent");
    if (val === "accepted" || val === "declined") return val;
  } catch {
    return null;
  }
  return null;
}

export function trackEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;
  if (getAnalyticsConsent() !== "accepted") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params ?? {});
  }
}
