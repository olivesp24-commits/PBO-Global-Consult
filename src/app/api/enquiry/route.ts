import { NextRequest, NextResponse } from "next/server";
import { ROUTING_RULES, SITE_CONFIG } from "@/content/site";
import { enquirySchema } from "@/lib/validation";

/**
 * In-memory sliding-window rate limiter per IP (PRD E-7).
 * Note: In multi-instance serverless production, back with Redis/Upstash.
 */
const RATE_LIMIT_MAP = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 6;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (RATE_LIMIT_MAP.get(ip) ?? []).filter(
    (t) => now - t < WINDOW_MS
  );
  if (timestamps.length >= MAX_REQUESTS) {
    RATE_LIMIT_MAP.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  RATE_LIMIT_MAP.set(ip, timestamps);
  return false;
}

function resolveRecipients(areas: string[], office: string): {
  desks: string[];
  recipients: string[];
} {
  const matched = ROUTING_RULES.filter((r) => areas.includes(r.serviceArea));
  const fallback = ROUTING_RULES.find((r) => r.serviceArea === "other")!;
  const rules = matched.length > 0 ? matched : [fallback];

  const desks = Array.from(new Set(rules.map((r) => r.practiceDesk)));
  const recipients = new Set<string>(
    rules.flatMap((r) => r.recipientEmails)
  );
  if (office !== "any") {
    recipients.add(`${office}@pboglobalconsults.com`);
  }
  return {
    desks,
    recipients: Array.from(recipients),
  };
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Too many submissions from this address. Please wait a few minutes or email info@pboglobalconsults.com directly.",
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please review the highlighted fields and try again.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  if (data.mode === "consultation" && (!data.preferredDate || !data.preferredTime)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Please select both a preferred date and time window for a consultation request.",
      },
      { status: 400 }
    );
  }

  const routing = resolveRecipients(data.areasOfInterest, data.preferredOffice);
  const referenceId = `PBO-${Date.now().toString(36).toUpperCase()}`;

  /**
   * Production Hook (PRD E-5, E-6, E-8):
   * - Send branded acknowledgement email to `data.email` via Resend when `RESEND_API_KEY` is configured.
   * - Send internal notification email to `routing.recipients`.
   * - Persist backup submission record to Postgres (Neon/Supabase) when `DATABASE_URL` is configured.
   */
  let emailDispatched = false;
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const ackRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from:
            process.env.RESEND_FROM_EMAIL ||
            `PBO Global Consults <${SITE_CONFIG.email}>`,
          to: [data.email],
          subject: `Acknowledgement of Your Advisory Enquiry (${referenceId})`,
          html: `
            <div style="font-family:Inter,Arial,sans-serif;color:#141B2B;max-width:600px;margin:0 auto;padding:24px;border:1px solid #E8E0CE;background:#FBF8F1;">
              <p style="font-size:12px;letter-spacing:0.14em;text-transform:uppercase;color:#8A6A2F;margin:0 0 8px;">PBO Global Consults</p>
              <h1 style="font-family:Georgia,serif;color:#0A1A3A;font-size:24px;margin:0 0 16px;">Thank you for contacting PBO Global Consults</h1>
              <p>Dear ${data.name},</p>
              <p>We have received your ${data.mode === "consultation" ? "consultation request" : "corporate enquiry"} (Reference: <strong>${referenceId}</strong>) and routed it to our <strong>${routing.desks.join(", ")}</strong>.</p>
              <p>A senior representative will respond within <strong>one business day</strong>.</p>
              <hr style="border:none;border-top:1px solid #E8E0CE;margin:20px 0;" />
              <p style="font-size:13px;color:#4A5568;">Complexity and Urgency. Simplified.<br/>Abuja · Dubai · London</p>
            </div>
          `,
        }),
      });
      emailDispatched = ackRes.ok;
    } catch {
      emailDispatched = false;
    }
  }

  return NextResponse.json(
    {
      ok: true,
      referenceId,
      routedDesks: routing.desks,
      routedRecipients: routing.recipients,
      emailDispatched,
      expectedResponseWindow: "Within 1 business day",
    },
    { status: 201 }
  );
}
