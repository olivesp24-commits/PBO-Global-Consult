"use client";

import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { OFFICE_LOCATIONS, SITE_CONFIG } from "@/content/site";
import { trackEvent } from "@/lib/analytics";
import { SERVICE_INTEREST_OPTIONS } from "@/lib/validation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Primitives";
import { WhatsappIcon } from "@/components/ui/SocialIcons";

interface SubmitResult {
  referenceId: string;
  routedDesks: string[];
  expectedResponseWindow: string;
  emailDispatched: boolean;
}

const SESSION_FORMATS = [
  {
    id: "30-min-scoping",
    title: "30-Min Executive Scoping Call",
    detail: "Rapid alignment on mandate scope, urgency, and practice fit.",
  },
  {
    id: "45-min-board",
    title: "45-Min Strategy & Capital Briefing",
    detail: "In-depth review of corporate strategy, finance, M&A, or turnaround.",
  },
  {
    id: "corridor-review",
    title: "Cross-Border Corridor Review",
    detail: "Structuring across Abuja, Dubai, and London regulatory hubs.",
  },
];

export function ConsultationBookingSection({
  initialServiceSlug,
}: {
  initialServiceSlug?: string;
}) {
  const [sessionFormat, setSessionFormat] = useState(SESSION_FORMATS[1].id);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [role, setRole] = useState("");
  const [country, setCountry] = useState("");
  const [companySize, setCompanySize] = useState("");
  const [preferredOffice, setPreferredOffice] = useState<
    "abuja" | "dubai" | "london" | "any"
  >("any");
  const [areasOfInterest, setAreasOfInterest] = useState<string[]>(() => {
    if (
      initialServiceSlug &&
      SERVICE_INTEREST_OPTIONS.some((o) => o.value === initialServiceSlug)
    ) {
      return [initialServiceSlug];
    }
    return [];
  });
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [humanVerified, setHumanVerified] = useState(false);

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [errorBanner, setErrorBanner] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [started, setStarted] = useState(false);

  function markStarted() {
    if (!started) {
      setStarted(true);
      trackEvent("enquiry_started", { mode: "consultation" });
    }
  }

  function toggleInterest(value: string) {
    markStarted();
    setAreasOfInterest((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorBanner("");
    setFieldErrors({});

    const formatLabel =
      SESSION_FORMATS.find((f) => f.id === sessionFormat)?.title ??
      "Strategy Consultation";

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "consultation",
          name,
          email,
          phone,
          companyName,
          role,
          country,
          companySize,
          preferredOffice,
          areasOfInterest,
          preferredDate,
          preferredTime,
          message: `[Session Format: ${formatLabel}] ${message}`,
          consent,
          website,
          humanCheckToken: humanVerified ? "verified-session" : "",
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        setStatus("error");
        setErrorBanner(
          json.error ||
            "Unable to schedule your consultation. Please check the highlighted fields."
        );
        if (json.fieldErrors) setFieldErrors(json.fieldErrors);
        return;
      }

      setStatus("success");
      setResult({
        referenceId: json.referenceId,
        routedDesks: json.routedDesks,
        expectedResponseWindow: json.expectedResponseWindow,
        emailDispatched: json.emailDispatched,
      });

      trackEvent("consultation_booked", {
        office: preferredOffice,
        format: sessionFormat,
        practices: areasOfInterest.join(","),
      });
    } catch {
      setStatus("error");
      setErrorBanner(
        "A network error interrupted your booking request. Please try again or use our live calendar portal."
      );
    }
  }

  const inputClass =
    "mt-2 w-full min-h-[48px] rounded-[6px] border border-[var(--border)] bg-[var(--surface)] px-4 text-[15px] text-[var(--ink-900)] focus:border-[var(--focus)] focus:outline-none";

  return (
    <section
      id="schedule-session"
      className="bg-[var(--surface)] pbo-section border-t border-[var(--border)]"
    >
      <div className="pbo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Session Formats + Live Calendar Portal */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <Eyebrow>Session Architecture</Eyebrow>
              <h2 className="type-h2 mt-3 text-[var(--navy-900)]">
                Choose your briefing format and preferred time.
              </h2>
              <p className="type-body mt-3 text-[var(--text-muted)]">
                Every consultation is led directly by a PBO Managing Director or
                Practice Lead under bilateral NDA protection.
              </p>
            </div>

            {/* Session Format Cards */}
            <div
              role="radiogroup"
              aria-label="Consultation Session Format"
              className="space-y-3"
            >
              {SESSION_FORMATS.map((fmt) => {
                const selected = sessionFormat === fmt.id;
                return (
                  <button
                    key={fmt.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setSessionFormat(fmt.id)}
                    className={cn(
                      "w-full rounded-[10px] border p-5 text-left transition-all duration-300 cursor-pointer",
                      selected
                        ? "border-[var(--navy-900)] bg-[var(--navy-900)] text-[var(--ivory-50)]"
                        : "border-[var(--border)] bg-[var(--ivory-50)] text-[var(--navy-900)] hover:border-[var(--gold-500)]"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[15px]">
                        {fmt.title}
                      </span>
                      <Clock
                        className={cn(
                          "h-4 w-4 shrink-0",
                          selected
                            ? "text-[var(--gold-400)]"
                            : "text-[var(--gold-700)]"
                        )}
                        aria-hidden="true"
                      />
                    </div>
                    <p
                      className={cn(
                        "type-small mt-1.5",
                        selected
                          ? "text-[var(--text-inverse-muted)]"
                          : "text-[var(--text-muted)]"
                      )}
                    >
                      {fmt.detail}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Instant Calendar Portal Card */}
            <div className="rounded-[10px] border border-[var(--border-inverse)] bg-[var(--navy-950)] p-7 text-[var(--ivory-50)]">
              <div className="flex items-center gap-3">
                <Calendar
                  className="h-5 w-5 text-[var(--gold-400)] shrink-0"
                  aria-hidden="true"
                />
                <Eyebrow inverse>Instant Calendar Booking</Eyebrow>
              </div>
              <p className="type-small mt-3 text-[var(--text-inverse-muted)]">
                Prefer to lock in an immediate slot directly on our partner
                calendar with instant calendar invite confirmation?
              </p>
              <a
                href={SITE_CONFIG.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("consultation_booked", {
                    method: "external_scheduler",
                  })
                }
                className="mt-5 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-tl-[10px] rounded-br-[10px] rounded-tr-none rounded-bl-none border border-[var(--gold-500)] bg-[var(--gold-500)] px-5 text-[14px] font-semibold text-[var(--navy-950)] transition-all duration-500 ease-[cubic-bezier(0.2,0,0,1)] hover:rounded-tl-none hover:rounded-br-none hover:rounded-tr-[10px] hover:rounded-bl-[10px] hover:bg-transparent hover:text-[var(--ivory-50)]"
              >
                <span>Open Live Scheduling Portal</span>
                <ExternalLink className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
              </a>
            </div>

            <div className="rounded-[10px] border border-[var(--border)] bg-[var(--ivory-50)] p-6">
              <div className="flex items-center gap-2.5">
                <WhatsappIcon className="h-5 w-5 text-[#128C7E] shrink-0" />
                <Eyebrow>Priority WhatsApp Scheduling</Eyebrow>
              </div>
              <p className="type-small mt-2.5 text-[var(--text-muted)]">
                Need immediate coordination with a partner desk? Open a prefilled
                WhatsApp scheduling message directly.
              </p>
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappNumber.replace(/[^\d]/g, "")}?text=${encodeURIComponent(
                  `Hello PBO Global Consults, I would like to book a ${
                    SESSION_FORMATS.find((f) => f.id === sessionFormat)?.title ??
                    "Strategic Consultation"
                  }${
                    areasOfInterest.length > 0
                      ? ` regarding ${areasOfInterest
                          .map((s) => s.replace(/-/g, " "))
                          .join(", ")}`
                      : ""
                  }.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_clicked", {
                    location: "book_consultation",
                  })
                }
                className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#25D366] px-4 text-[14px] font-semibold text-[#052E16] transition-opacity hover:opacity-95"
              >
                <WhatsappIcon className="h-4 w-4" />
                <span>Book via WhatsApp ({SITE_CONFIG.whatsappNumber})</span>
              </a>
            </div>
          </div>

          {/* Right Column: Dedicated Consultation Request Form */}
          <div className="lg:col-span-7">
            {status === "success" && result ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-[10px] border border-[var(--success)]/40 bg-[#F3FAF6] p-8 lg:p-10"
              >
                <div className="flex items-start gap-4">
                  <CheckCircle2
                    className="h-7 w-7 stroke-[1.5] text-[var(--success)] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-[var(--success)]">
                      Consultation Requested · Ref {result.referenceId}
                    </p>
                    <h3 className="type-h2 mt-2 text-[var(--navy-900)]">
                      Thank you, {name}. Your consultation slot is queued.
                    </h3>
                    <p className="type-body mt-3 text-[var(--ink-900)]">
                      Assigned to:{" "}
                      <strong>{result.routedDesks.join(", ")}</strong> for{" "}
                      <strong>
                        {preferredDate} ({preferredTime})
                      </strong>
                      . Calendar confirmation will be issued{" "}
                      <strong>{result.expectedResponseWindow}</strong>.
                    </p>
                    <div className="mt-8">
                      <Button
                        type="button"
                        variant="secondary"
                        onClick={() => {
                          setStatus("idle");
                          setMessage("");
                          setResult(null);
                        }}
                      >
                        Schedule Another Session
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-[10px] border border-[var(--border)] bg-[var(--ivory-50)] p-7 lg:p-10 space-y-6"
              >
                <div className="border-b border-[var(--border)] pb-5">
                  <Eyebrow>Consultation Request Form</Eyebrow>
                  <h3 className="type-h2 mt-2 text-[var(--navy-900)]">
                    Reserve Your Advisory Session
                  </h3>
                </div>

                {status === "error" && errorBanner ? (
                  <div
                    role="alert"
                    aria-live="assertive"
                    className="flex items-start gap-3 rounded-[8px] border border-[var(--error)] bg-[#FDF2F2] p-4 text-[var(--error)]"
                  >
                    <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-[14px] font-medium">{errorBanner}</p>
                  </div>
                ) : null}

                {/* Honeypot */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="book-website-hp">Website</label>
                  <input
                    id="book-website-hp"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                {/* Date & Time Highlight Box */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 rounded-[10px] border border-[var(--gold-500)]/50 bg-[var(--surface)] p-5">
                  <div>
                    <label
                      htmlFor="book-date"
                      className="block text-[14px] font-semibold text-[var(--navy-900)]"
                    >
                      Preferred Date (Required)
                    </label>
                    <input
                      id="book-date"
                      type="date"
                      required
                      value={preferredDate}
                      onChange={(e) => {
                        markStarted();
                        setPreferredDate(e.target.value);
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="book-time"
                      className="block text-[14px] font-semibold text-[var(--navy-900)]"
                    >
                      Preferred Time Window (Required)
                    </label>
                    <select
                      id="book-time"
                      required
                      value={preferredTime}
                      onChange={(e) => {
                        markStarted();
                        setPreferredTime(e.target.value);
                      }}
                      className={inputClass}
                    >
                      <option value="">Select time window</option>
                      <option value="09:00-11:00">09:00 to 11:00 (Local Hub Time)</option>
                      <option value="11:00-13:00">11:00 to 13:00 (Local Hub Time)</option>
                      <option value="14:00-16:00">14:00 to 16:00 (Local Hub Time)</option>
                      <option value="16:00-17:30">16:00 to 17:30 (Local Hub Time)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="book-name"
                      className="block text-[14px] font-semibold text-[var(--navy-900)]"
                    >
                      Full Name (Required)
                    </label>
                    <input
                      id="book-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        markStarted();
                        setName(e.target.value);
                      }}
                      className={inputClass}
                    />
                    {fieldErrors.name?.[0] ? (
                      <p className="mt-1.5 text-[13px] text-[var(--error)]">
                        {fieldErrors.name[0]}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="book-email"
                      className="block text-[14px] font-semibold text-[var(--navy-900)]"
                    >
                      Work Email Address (Required)
                    </label>
                    <input
                      id="book-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={inputClass}
                    />
                    {fieldErrors.email?.[0] ? (
                      <p className="mt-1.5 text-[13px] text-[var(--error)]">
                        {fieldErrors.email[0]}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="book-phone"
                      className="block text-[14px] font-semibold text-[var(--navy-900)]"
                    >
                      Telephone / WhatsApp (Required)
                    </label>
                    <input
                      id="book-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={inputClass}
                    />
                    {fieldErrors.phone?.[0] ? (
                      <p className="mt-1.5 text-[13px] text-[var(--error)]">
                        {fieldErrors.phone[0]}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="book-company"
                      className="block text-[14px] font-semibold text-[var(--navy-900)]"
                    >
                      Organisation Name (Required)
                    </label>
                    <input
                      id="book-company"
                      type="text"
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className={inputClass}
                    />
                    {fieldErrors.companyName?.[0] ? (
                      <p className="mt-1.5 text-[13px] text-[var(--error)]">
                        {fieldErrors.companyName[0]}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="book-role"
                      className="block text-[14px] font-semibold text-[var(--navy-900)]"
                    >
                      Your Title / Role (Required)
                    </label>
                    <input
                      id="book-role"
                      type="text"
                      required
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className={inputClass}
                    />
                    {fieldErrors.role?.[0] ? (
                      <p className="mt-1.5 text-[13px] text-[var(--error)]">
                        {fieldErrors.role[0]}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="book-country"
                      className="block text-[14px] font-semibold text-[var(--navy-900)]"
                    >
                      Country / Jurisdiction (Required)
                    </label>
                    <input
                      id="book-country"
                      type="text"
                      required
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className={inputClass}
                    />
                    {fieldErrors.country?.[0] ? (
                      <p className="mt-1.5 text-[13px] text-[var(--error)]">
                        {fieldErrors.country[0]}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="book-size"
                      className="block text-[14px] font-semibold text-[var(--navy-900)]"
                    >
                      Organisation Size (Optional)
                    </label>
                    <select
                      id="book-size"
                      value={companySize}
                      onChange={(e) => setCompanySize(e.target.value)}
                      className={inputClass}
                    >
                      <option value="">Select headcount range</option>
                      <option value="1-50">1 to 50 employees</option>
                      <option value="51-250">51 to 250 employees</option>
                      <option value="251-1000">251 to 1,000 employees</option>
                      <option value="1000+">1,000+ employees / Institution</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="book-office"
                      className="block text-[14px] font-semibold text-[var(--navy-900)]"
                    >
                      Preferred Advisory Desk
                    </label>
                    <select
                      id="book-office"
                      value={preferredOffice}
                      onChange={(e) =>
                        setPreferredOffice(
                          e.target.value as "abuja" | "dubai" | "london" | "any"
                        )
                      }
                      className={inputClass}
                    >
                      <option value="any">Route automatically by practice</option>
                      {OFFICE_LOCATIONS.map((o) => (
                        <option key={o.id} value={o.id}>
                          {o.city} ({o.regionLabel})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <span className="block text-[14px] font-semibold text-[var(--navy-900)]">
                    Consultation Focus Areas (Required: select one or more)
                  </span>
                  <div
                    role="group"
                    aria-label="Consultation Focus Areas"
                    className="mt-3 flex flex-wrap gap-2.5"
                  >
                    {SERVICE_INTEREST_OPTIONS.map((option) => {
                      const selected = areasOfInterest.includes(option.value);
                      return (
                        <button
                          key={option.value}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => toggleInterest(option.value)}
                          className={cn(
                            "min-h-[42px] rounded-[999px] border px-4 py-1.5 text-[13px] font-medium transition-colors cursor-pointer",
                            selected
                              ? "border-[var(--navy-900)] bg-[var(--navy-900)] text-[var(--ivory-50)]"
                              : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink-900)] hover:border-[var(--navy-900)]"
                          )}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                  {fieldErrors.areasOfInterest?.[0] ? (
                    <p className="mt-2 text-[13px] text-[var(--error)]">
                      {fieldErrors.areasOfInterest[0]}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="book-message"
                    className="block text-[14px] font-semibold text-[var(--navy-900)]"
                  >
                    Session Agenda & Objectives (Required)
                  </label>
                  <textarea
                    id="book-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-2 w-full rounded-[6px] border border-[var(--border)] bg-[var(--surface)] p-4 text-[15px] text-[var(--ink-900)] focus:border-[var(--focus)] focus:outline-none"
                  />
                  {fieldErrors.message?.[0] ? (
                    <p className="mt-1.5 text-[13px] text-[var(--error)]">
                      {fieldErrors.message[0]}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-4 border-t border-[var(--border)] pt-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] p-4">
                    <div className="flex items-center gap-3">
                      <ShieldCheck
                        className="h-5 w-5 stroke-[1.5] text-[var(--gold-700)]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-[14px] font-semibold text-[var(--navy-900)]">
                          Verification Check
                        </p>
                        <p className="text-[12px] text-[var(--text-muted)]">
                          Confirms a legitimate executive booking request
                        </p>
                      </div>
                    </div>
                    <label className="inline-flex min-h-[44px] items-center gap-2.5 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={humanVerified}
                        onChange={(e) => setHumanVerified(e.target.checked)}
                        className="h-5 w-5 accent-[var(--navy-900)]"
                      />
                      <span className="text-[14px] font-medium text-[var(--navy-900)]">
                        Confirm legitimate request
                      </span>
                    </label>
                  </div>

                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-1 h-5 w-5 shrink-0 accent-[var(--navy-900)]"
                    />
                    <span className="type-small text-[var(--text-muted)]">
                      I consent to PBO Global Consults processing these details
                      to arrange my consultation in accordance with the{" "}
                      <Link
                        href="/privacy-policy"
                        className="text-[var(--navy-700)] underline underline-offset-4"
                      >
                        Privacy Policy
                      </Link>
                      . (Required)
                    </span>
                  </label>
                </div>

                <Button
                  type="submit"
                  variant="primary-dark"
                  size="lg"
                  disabled={status === "loading"}
                  className="w-full sm:w-auto"
                >
                  {status === "loading" ? (
                    <span className="inline-flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Confirming Consultation...</span>
                    </span>
                  ) : (
                    "Request Consultation Slot"
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
