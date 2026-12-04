"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { trackEvent } from "@/lib/analytics";

export type HeroVideoProps = {
  /** Headline. Default is the brand tagline from the client brief. */
  headline?: string;
  /** Supporting copy. Default is taken from the approved "About" text. */
  subcopy?: string;
  /** Video sources, smallest/most compatible last. */
  sources?: { src: string; type: string }[];
  /** Poster shown before load, on slow/data-saver connections, and with reduced motion. */
  poster?: string;
  /** Accessible description of what the video shows. */
  posterAlt?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
};

function subscribeMedia(callback: () => void) {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", callback);
  const conn = (
    navigator as Navigator & {
      connection?: EventTarget & {
        saveData?: boolean;
        effectiveType?: string;
      };
    }
  ).connection;
  conn?.addEventListener?.("change", callback);
  return () => {
    mql.removeEventListener("change", callback);
    conn?.removeEventListener?.("change", callback);
  };
}

function getAllowVideoSnapshot(): boolean {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const conn = (
    navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }
  ).connection;
  const constrained =
    conn?.saveData === true ||
    ["slow-2g", "2g"].includes(conn?.effectiveType ?? "");
  return !reduced && !constrained;
}

function getAllowVideoServerSnapshot(): boolean {
  return false;
}

export function HeroVideo({
  headline = "Complexity and Urgency. Simplified.",
  subcopy = "A strategic management consulting and corporate advisory firm helping organisations navigate complexity, unlock opportunities and achieve sustainable business growth.",
  sources = [{ src: "/video/pbo-hero.mp4", type: "video/mp4" }],
  poster = "/video/pbo-hero-poster.jpg",
  posterAlt = "",
  primaryCta = {
    label: "Book a Consultation",
    href: "/book-consultation",
  },
  secondaryCta = { label: "Explore Our Services", href: "/services" },
}: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const allowVideo = useSyncExternalStore(
    subscribeMedia,
    getAllowVideoSnapshot,
    getAllowVideoServerSnapshot
  );
  const [playing, setPlaying] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  // Start playback once allowed (muted autoplay is permitted by browsers).
  useEffect(() => {
    if (!allowVideo) return;
    const v = videoRef.current;
    if (!v) return;
    v.play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  }, [allowVideo]);

  const toggle = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play()
        .then(() => {
          setPlaying(true);
          trackEvent("hero_video_played", { location: "home_hero" });
        })
        .catch(() => {});
    } else {
      v.pause();
      setPlaying(false);
    }
  }, []);

  // Pause when the tab is hidden to save battery/data.
  useEffect(() => {
    const onVis = () => {
      const v = videoRef.current;
      if (document.hidden && v && !v.paused) {
        v.pause();
        setPlaying(false);
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const rise =
    "motion-safe:animate-[hero-rise_700ms_cubic-bezier(0.2,0,0,1)_both]";

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-navy-950 text-ivory-50"
    >
      {/* Poster: always rendered underneath; this is the LCP image */}
      <Image
        src={poster}
        alt={posterAlt}
        fill
        priority
        sizes="100vw"
        className="-z-30 object-cover object-center"
      />

      {/* Video layer */}
      {allowVideo && (
        <video
          ref={videoRef}
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={poster}
          aria-hidden="true"
          tabIndex={-1}
          onCanPlay={() => setVideoReady(true)}
          onError={() => {
            setVideoReady(false);
            setPlaying(false);
          }}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          {sources.map((s) => (
            <source key={s.src} src={s.src} type={s.type} />
          ))}
        </video>
      )}

      {/* Navy overlay: strong on the left for text, opens up on the right */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/90 via-navy-950/60 to-navy-950/20 md:from-navy-950/85 md:via-navy-950/55"
      />
      {/* Bottom fade into the next section */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-navy-950/70 to-transparent"
      />

      <div className="mx-auto w-full max-w-[1240px] px-6 pb-24 pt-32 md:px-12">
        <div className="max-w-[40rem]">
          <h1
            id="hero-heading"
            className={`font-display text-[44px] font-semibold leading-[48px] tracking-tight md:text-[72px] md:leading-[76px] ${rise}`}
          >
            {headline}
          </h1>

          <div
            aria-hidden="true"
            className={`mt-8 h-px w-24 bg-gold-500 ${rise}`}
            style={{ animationDelay: "150ms" }}
          />

          <p
            className={`mt-8 max-w-[34rem] text-lg leading-[30px] text-ivory-50/85 md:text-xl md:leading-8 ${rise}`}
            style={{ animationDelay: "250ms" }}
          >
            {subcopy}
          </p>

          <div
            className={`mt-10 flex flex-col gap-4 sm:flex-row ${rise}`}
            style={{ animationDelay: "350ms" }}
          >
            <Link
              href={primaryCta.href}
              onClick={() =>
                trackEvent("cta_clicked", {
                  location: "home_hero",
                  cta: "book_consultation",
                })
              }
              className="inline-flex h-14 items-center justify-center rounded-tl-[10px] rounded-br-[10px] rounded-tr-none rounded-bl-none border border-gold-500 bg-gold-500 px-8 text-[15px] font-semibold text-navy-950 transition-all duration-500 ease-[cubic-bezier(0.2,0,0,1)] hover:rounded-tl-none hover:rounded-br-none hover:rounded-tr-[10px] hover:rounded-bl-[10px] hover:bg-ivory-50 hover:border-ivory-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory-50"
            >
              {primaryCta.label}
            </Link>
            <Link
              href={secondaryCta.href}
              onClick={() =>
                trackEvent("cta_clicked", {
                  location: "home_hero",
                  cta: "explore_services",
                })
              }
              className="inline-flex h-14 items-center justify-center rounded-tl-[10px] rounded-br-[10px] rounded-tr-none rounded-bl-none border border-gold-500 px-8 text-[15px] font-semibold text-ivory-50 transition-all duration-500 ease-[cubic-bezier(0.2,0,0,1)] hover:rounded-tl-none hover:rounded-br-none hover:rounded-tr-[10px] hover:rounded-bl-[10px] hover:bg-gold-500 hover:text-navy-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory-50"
            >
              {secondaryCta.label}
            </Link>
          </div>
        </div>
      </div>

      {/* Pause / play control (WCAG 2.2.2: moving content over 5s needs a pause) */}
      {allowVideo && videoReady && (
        <button
          type="button"
          onClick={toggle}
          aria-pressed={!playing}
          aria-label={playing ? "Pause background video" : "Play background video"}
          className="absolute bottom-6 right-6 flex h-11 w-11 items-center justify-center rounded-full border border-ivory-50/40 bg-navy-950/50 text-ivory-50 transition-colors duration-150 hover:border-gold-500 hover:text-gold-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory-50 md:bottom-10 md:right-12 cursor-pointer"
        >
          {playing ? (
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <rect x="2" y="1" width="3.5" height="12" fill="currentColor" />
              <rect x="8.5" y="1" width="3.5" height="12" fill="currentColor" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M3 1.5v11l9-5.5z" fill="currentColor" />
            </svg>
          )}
        </button>
      )}
    </section>
  );
}

export default HeroVideo;
