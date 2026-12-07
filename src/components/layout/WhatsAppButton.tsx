"use client";

import { Send, X } from "lucide-react";
import { useEffect, useState } from "react";
import { WhatsappIcon } from "@/components/ui/SocialIcons";
import { SITE_CONFIG } from "@/content/site";
import { trackEvent } from "@/lib/analytics";

const QUICK_TOPICS = [
  {
    id: "strategy",
    label: "Strategic Consultation",
    preset:
      "Hello PBO Global Consults, I would like to schedule a strategic consultation with your advisory desk.",
  },
  {
    id: "cac",
    label: "Business Registration & CAC",
    preset:
      "Hello PBO Global Consults, I would like guidance on CAC business registration and corporate affairs.",
  },
  {
    id: "solar",
    label: "Solar Energy Advisory",
    preset:
      "Hello PBO Global Consults, I would like to discuss a commercial or institutional solar energy project.",
  },
  {
    id: "finance",
    label: "Corporate Finance & Real Estate",
    preset:
      "Hello PBO Global Consults, I would like to speak with your Corporate Finance and Capital desk.",
  },
] as const;

export function WhatsAppButton() {
  const [open, setOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string>(QUICK_TOPICS[0].id);
  const [message, setMessage] = useState<string>(QUICK_TOPICS[0].preset);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const rawNumber = SITE_CONFIG.whatsappNumber.replace(/[^\d]/g, "");
  const whatsappHref = `https://wa.me/${rawNumber}?text=${encodeURIComponent(
    message.trim() || QUICK_TOPICS[0].preset
  )}`;

  function handleSelectTopic(topicId: string, preset: string) {
    setSelectedTopic(topicId);
    setMessage(preset);
  }

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {open ? (
        <div
          role="dialog"
          aria-label="WhatsApp Advisory Desk"
          className="w-[330px] sm:w-[360px] rounded-[10px] border border-[var(--border)] bg-[var(--surface)] shadow-2xl overflow-hidden"
        >
          <div className="flex items-start justify-between gap-3 bg-[var(--navy-950)] px-5 py-4 text-[var(--ivory-50)]">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366]/15 text-[#25D366]">
                <WhatsappIcon className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--gold-400)]">
                  Priority WhatsApp Desk
                </p>
                <p className="text-[14px] font-semibold text-[var(--ivory-50)]">
                  {SITE_CONFIG.name}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp concierge"
              className="flex h-8 w-8 items-center justify-center rounded-[8px] text-[var(--text-inverse-muted)] hover:bg-white/10 hover:text-[var(--ivory-50)] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="p-5 space-y-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--gold-700)]">
                Select Inquiry Topic
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {QUICK_TOPICS.map((topic) => {
                  const active = selectedTopic === topic.id;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => handleSelectTopic(topic.id, topic.preset)}
                      className={`rounded-[8px] border px-2.5 py-1.5 text-[12px] font-medium transition-colors cursor-pointer ${
                        active
                          ? "border-[var(--navy-900)] bg-[var(--navy-900)] text-[var(--ivory-50)]"
                          : "border-[var(--border)] bg-[var(--ivory-50)] text-[var(--navy-900)] hover:border-[var(--gold-500)]"
                      }`}
                    >
                      {topic.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="pbo-whatsapp-message"
                className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--gold-700)]"
              >
                Your Message
              </label>
              <textarea
                id="pbo-whatsapp-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-2 w-full rounded-[8px] border border-[var(--border)] bg-[var(--ivory-50)] px-3 py-2.5 text-[13px] text-[var(--ink-900)] focus:border-[var(--focus)] focus:outline-none"
              />
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("whatsapp_clicked", {
                  location: "floating_widget",
                  topic: selectedTopic,
                })
              }
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#25D366] px-4 text-[14px] font-semibold text-[#052E16] transition-opacity hover:opacity-95"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Start Chat on WhatsApp</span>
            </a>
            <p className="text-center font-mono text-[11px] text-[var(--text-muted)]">
              Direct Desk: {SITE_CONFIG.whatsappNumber}
            </p>
          </div>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? "Close WhatsApp chat" : "Chat with PBO on WhatsApp"}
        className="group flex h-13 items-center gap-2.5 rounded-full border border-[var(--gold-500)]/60 bg-[var(--navy-950)] px-4 sm:px-5 text-[var(--ivory-50)] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--gold-500)] cursor-pointer"
      >
        <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-[#25D366] text-[#052E16]">
          <WhatsappIcon className="h-4 w-4" />
        </span>
        <span className="hidden sm:inline text-[13px] font-semibold tracking-[0.02em]">
          WhatsApp Desk
        </span>
      </button>
    </div>
  );
}
