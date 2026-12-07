"use client";

import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { OFFICE_LOCATIONS, SITE_CONFIG } from "@/content/site";
import { trackEvent } from "@/lib/analytics";
import { SERVICE_INTEREST_OPTIONS } from "@/lib/validation";
import { cn } from "@/lib/utils";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Primitives";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  TiktokIcon,
  XIcon,
} from "@/components/ui/SocialIcons";

interface SubmitResult {
  referenceId: string;
  routedDesks: string[];
  expectedResponseWindow: string;
  emailDispatched: boolean;
}

export function EnquirySection({
  initialServiceSlug,
}: {
  initialServiceSlug?: string;
}) {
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
      trackEvent("enquiry_started", { mode: "enquiry" });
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

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "enquiry",
          name,
          email,
          phone,
          companyName,
          role,
          country,
          companySize,
          preferredOffice,
          areasOfInterest,
          preferredDate: "",
          preferredTime: "",
          message,
          consent,
          website,
          humanCheckToken: humanVerified ? "verified-session" : "",
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        setStatus("error");
        setErrorBanner(
          json.error || "Unable to submit your enquiry. Please check your details."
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

      trackEvent("enquiry_submitted", {
        office: preferredOffice,
        practices: areasOfInterest.join(","),
      });
    } catch {
      setStatus("error");
      setErrorBanner(
        "A network error interrupted submission. Please try again or email info@pboglobalconsults.com."
      );
    }
  }

  const inputClass =
    "mt-2 w-full min-h-[48px] rounded-[6px] border border-[var(--border)] bg-[var(--surface)] px-4 text-[15px] text-[var(--ink-900)] focus:border-[var(--focus)] focus:outline-none";

  return (
    <section
      id="enquiry-form"
      className="bg-[var(--surface)] pbo-section border-t border-[var(--border)]"
    >
      <div className="pbo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Direct Contact Channels Column */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <Eyebrow>Direct Correspondence</Eyebrow>
              <h2 className="type-h2 mt-3 text-[var(--navy-900)]">
                Send a message to our regional desks.
              </h2>
              <p className="type-body mt-4 text-[var(--text-muted)]">
                For RFPs, institutional partnerships, media enquiries, or
                general correspondence across Abuja, Dubai, and London.
              </p>
            </div>

            <div className="rounded-[10px] border border-[var(--border)] bg-[var(--ivory-50)] p-6 space-y-5">
              <div>
                <p className="flex items-center gap-2 type-eyebrow text-[var(--gold-700)]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Executive Email</span>
                </p>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="mt-2 block text-[15px] font-semibold text-[var(--navy-900)] hover:text-[var(--gold-700)] transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>

              <div className="border-t border-[var(--border)] pt-4">
                <p className="flex items-center gap-2 type-eyebrow text-[var(--gold-700)]">
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>Priority WhatsApp Desk</span>
                </p>
                <p className="type-small mt-1.5 text-[var(--text-muted)]">
                  Direct partner desk for rapid introductory coordination:
                </p>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-[48px] w-full items-center justify-center rounded-tl-[10px] rounded-br-[10px] rounded-tr-none rounded-bl-none border border-[var(--navy-900)] px-4 text-[14px] font-semibold text-[var(--navy-900)] transition-all duration-500 ease-[cubic-bezier(0.2,0,0,1)] hover:rounded-tl-none hover:rounded-br-none hover:rounded-tr-[10px] hover:rounded-bl-[10px] hover:bg-[var(--navy-900)] hover:text-[var(--ivory-50)]"
                >
                  WhatsApp Desk ({SITE_CONFIG.whatsappNumber})
                </a>
              </div>
            </div>

            <div className="rounded-[10px] border border-[var(--border-inverse)] bg-[var(--navy-900)] p-6 text-[var(--ivory-50)]">
              <Eyebrow inverse>Scheduled Strategy Call</Eyebrow>
              <p className="type-small mt-2 text-[var(--text-inverse-muted)]">
                Need a dedicated 30 or 45 minute advisory briefing with a
                preferred date and time?
              </p>
              <ButtonLink
                href="/book-consultation"
                variant="primary"
                size="md"
                className="mt-4 w-full"
                withArrow
              >
                Book a Consultation
              </ButtonLink>
            </div>

            <div className="rounded-[10px] border border-[var(--border)] bg-[var(--ivory-50)] p-6">
              <Eyebrow>Official Social Channels</Eyebrow>
              <p className="type-small mt-2 text-[var(--text-muted)]">
                Follow PBO Global Consults insights and firm updates:
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <a
                  href={SITE_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="PBO Global Consults on LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-[var(--border)] bg-[var(--surface)] text-[var(--navy-900)] transition-colors hover:border-[var(--gold-500)] hover:text-[var(--gold-700)]"
                >
                  <LinkedinIcon className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONFIG.socials.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="PBO Global Consults on TikTok"
                  className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-[var(--border)] bg-[var(--surface)] text-[var(--navy-900)] transition-colors hover:border-[var(--gold-500)] hover:text-[var(--gold-700)]"
                >
                  <TiktokIcon className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONFIG.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="PBO Global Consults on Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-[var(--border)] bg-[var(--surface)] text-[var(--navy-900)] transition-colors hover:border-[var(--gold-500)] hover:text-[var(--gold-700)]"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONFIG.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="PBO Global Consults on Facebook"
                  className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-[var(--border)] bg-[var(--surface)] text-[var(--navy-900)] transition-colors hover:border-[var(--gold-500)] hover:text-[var(--gold-700)]"
                >
                  <FacebookIcon className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONFIG.socials.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="PBO Global Consults on X"
                  className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-[var(--border)] bg-[var(--surface)] text-[var(--navy-900)] transition-colors hover:border-[var(--gold-500)] hover:text-[var(--gold-700)]"
                >
                  <XIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right General Enquiry Form */}
          <div className="lg:col-span-8">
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
                      Enquiry Received · Ref {result.referenceId}
                    </p>
                    <h3 className="type-h2 mt-2 text-[var(--navy-900)]">
                      Thank you, {name}. Your message has been routed.
                    </h3>
                    <p className="type-body mt-3 text-[var(--ink-900)]">
                      Routed to:{" "}
                      <strong>{result.routedDesks.join(", ")}</strong>. Expected
                      response: <strong>{result.expectedResponseWindow}</strong>.
                    </p>
                    <p className="type-small mt-3 text-[var(--text-muted)]">
                      {result.emailDispatched
                        ? `An automated confirmation summary has been sent to ${email}.`
                        : `Acknowledgement recorded for ${email}.`}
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
                        Submit Another Enquiry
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
                  <Eyebrow>Corporate Enquiry Form</Eyebrow>
                  <h3 className="type-h2 mt-2 text-[var(--navy-900)]">
                    Submit a General or RFP Enquiry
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
                  <label htmlFor="pbo-website-hp">Website</label>
                  <input
                    id="pbo-website-hp"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="enq-name"
                      className="block text-[14px] font-semibold text-[var(--navy-900)]"
                    >
                      Full Name (Required)
                    </label>
                    <input
                      id="enq-name"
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
                      htmlFor="enq-email"
                      className="block text-[14px] font-semibold text-[var(--navy-900)]"
                    >
                      Work Email Address (Required)
                    </label>
                    <input
                      id="enq-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        markStarted();
                        setEmail(e.target.value);
                      }}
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
                      htmlFor="enq-phone"
                      className="block text-[14px] font-semibold text-[var(--navy-900)]"
                    >
                      Telephone Number (Required)
                    </label>
                    <input
                      id="enq-phone"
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
                      htmlFor="enq-company"
                      className="block text-[14px] font-semibold text-[var(--navy-900)]"
                    >
                      Company / Institution Name (Required)
                    </label>
                    <input
                      id="enq-company"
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
                      htmlFor="enq-role"
                      className="block text-[14px] font-semibold text-[var(--navy-900)]"
                    >
                      Your Role / Title (Required)
                    </label>
                    <input
                      id="enq-role"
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
                      htmlFor="enq-country"
                      className="block text-[14px] font-semibold text-[var(--navy-900)]"
                    >
                      Country / Jurisdiction (Required)
                    </label>
                    <input
                      id="enq-country"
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
                      htmlFor="enq-size"
                      className="block text-[14px] font-semibold text-[var(--navy-900)]"
                    >
                      Organisation Size (Optional)
                    </label>
                    <select
                      id="enq-size"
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
                      htmlFor="enq-office"
                      className="block text-[14px] font-semibold text-[var(--navy-900)]"
                    >
                      Regional Desk
                    </label>
                    <select
                      id="enq-office"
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
                    Areas of Interest (Required: select one or more)
                  </span>
                  <div
                    role="group"
                    aria-label="Areas of Interest"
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
                    htmlFor="enq-message"
                    className="block text-[14px] font-semibold text-[var(--navy-900)]"
                  >
                    Enquiry Message (Required)
                  </label>
                  <textarea
                    id="enq-message"
                    rows={5}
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
                          Submission Verification
                        </p>
                        <p className="text-[12px] text-[var(--text-muted)]">
                          Confirms a legitimate corporate enquiry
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
                        Confirm legitimate enquiry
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
                      I consent to PBO Global Consults processing the details
                      provided above to respond to my enquiry in accordance with
                      the{" "}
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
                      <span>Routing Enquiry...</span>
                    </span>
                  ) : (
                    "Submit Corporate Enquiry"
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
