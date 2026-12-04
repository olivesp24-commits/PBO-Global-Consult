"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { SITE_CONFIG } from "@/content/site";

declare global {
  interface Window {
    pboConsentGranted?: boolean;
  }
}

const CONSENT_EVENT = "pbo-consent-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CONSENT_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CONSENT_EVENT, callback);
  };
}

function getSnapshot(): string {
  try {
    return window.localStorage.getItem("pbo_cookie_consent") ?? "unset";
  } catch {
    return "unset";
  }
}

function getServerSnapshot(): string {
  return "ssr";
}

export function CookieBanner() {
  const status = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  function handleConsent(choice: "accepted" | "declined") {
    try {
      window.localStorage.setItem("pbo_cookie_consent", choice);
    } catch {
      // Ignore storage errors in strict privacy modes
    }
    if (choice === "accepted" && SITE_CONFIG.gaMeasurementId) {
      window.pboConsentGranted = true;
      if (!document.getElementById("pbo-ga-script")) {
        const s = document.createElement("script");
        s.id = "pbo-ga-script";
        s.async = true;
        s.src = `https://www.googletagmanager.com/gtag/js?id=${SITE_CONFIG.gaMeasurementId}`;
        document.head.appendChild(s);

        window.dataLayer = window.dataLayer || [];
        window.gtag = function gtag(...args: unknown[]) {
          window.dataLayer?.push(args);
        };
        window.gtag("js", new Date());
        window.gtag("config", SITE_CONFIG.gaMeasurementId, {
          anonymize_ip: true,
        });
      }
    }
    window.dispatchEvent(new Event(CONSENT_EVENT));
  }

  if (status !== "unset") return null;

  return (
    <aside
      aria-label="Cookie preferences"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-[1144px] rounded-[10px] border border-[var(--gold-500)]/40 bg-[var(--navy-950)] p-6 text-[var(--ivory-50)]"
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <p className="type-eyebrow text-[var(--gold-500)]">
            Privacy & Analytics Consent
          </p>
          <p className="type-small mt-2 text-[var(--text-inverse-muted)]">
            PBO Global Consults uses essential cookies for site security and
            requests your consent for optional analytics cookies to improve our
            advisory experience. Read our{" "}
            <Link
              href="/privacy-policy"
              className="text-[var(--ivory-50)] underline decoration-[var(--gold-500)] underline-offset-4 hover:text-[var(--gold-400)]"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleConsent("declined")}
            className="min-h-[44px] rounded-[2px] border border-[var(--gold-500)]/50 px-5 text-[14px] font-medium text-[var(--ivory-50)] hover:bg-[var(--navy-800)] cursor-pointer"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => handleConsent("accepted")}
            className="min-h-[44px] rounded-[2px] bg-[var(--gold-500)] px-5 text-[14px] font-medium text-[var(--navy-950)] hover:bg-[var(--gold-400)] cursor-pointer"
          >
            Accept Analytics
          </button>
        </div>
      </div>
    </aside>
  );
}
