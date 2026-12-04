"use client";

import { Check, Copy, Share2 } from "lucide-react";
import { useState } from "react";
import { LinkedinIcon } from "@/components/ui/SocialIcons";

export function ShareArticleBar({
  title,
  url,
}: {
  title: string;
  url: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const linkedinShare = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
    url
  )}`;
  const xShare = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    title
  )}&url=${encodeURIComponent(url)}`;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="inline-flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-[0.1em] text-[var(--ink-600)]">
        <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
        Share
      </span>
      <a
        href={linkedinShare}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[40px] items-center gap-2 border border-[var(--border)] bg-[var(--surface)] px-3.5 text-[13px] font-medium text-[var(--navy-900)] hover:border-[var(--navy-900)]"
      >
        <LinkedinIcon className="h-3.5 w-3.5" />
        <span>LinkedIn</span>
      </a>
      <a
        href={xShare}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[40px] items-center gap-2 border border-[var(--border)] bg-[var(--surface)] px-3.5 text-[13px] font-medium text-[var(--navy-900)] hover:border-[var(--navy-900)]"
      >
        <span>X</span>
      </a>
      <button
        type="button"
        onClick={copyLink}
        className="inline-flex min-h-[40px] items-center gap-2 border border-[var(--border)] bg-[var(--surface)] px-3.5 text-[13px] font-medium text-[var(--navy-900)] hover:border-[var(--navy-900)] cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[var(--success)]" aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Copy Link</span>
          </>
        )}
      </button>
    </div>
  );
}
