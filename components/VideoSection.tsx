"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Film, Play, X } from "lucide-react";
import type { VideoContent } from "@/lib/content";
import { ImagePlaceholder } from "./ui/ImagePlaceholder";
import { Reveal } from "./ui/Reveal";

/** Extract an embeddable URL from a configured YouTube/Vimeo link. */
function embedUrl(video: VideoContent): string | null {
  if (video.sourceType === "youtube") {
    const match = video.url.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/
    );
    return match ? `https://www.youtube-nocookie.com/embed/${match[1]}?autoplay=1&rel=0` : null;
  }
  if (video.sourceType === "vimeo") {
    const match = video.url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    return match ? `https://player.vimeo.com/video/${match[1]}?autoplay=1` : null;
  }
  return null;
}

/** Cinematic presentation block with a fullscreen modal player (no autoplay with sound). */
export function VideoSection({ video }: { video: VideoContent }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const configured =
    (video.sourceType === "mp4" && Boolean(video.url)) || Boolean(embedUrl(video));

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open, close]);

  return (
    <section id="presentation" className="scroll-mt-20 bg-navy border-y hairline">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-36">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="kicker text-stellar">Presentation</p>
          <h2 className="mt-4 text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-metal text-balance">
            {video.title}
          </h2>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-mist">{video.description}</p>
        </Reveal>

        <Reveal delay={0.15} className="mt-14">
          <div className="group relative mx-auto aspect-video w-full max-w-5xl overflow-hidden rounded-2xl border hairline border shadow-[0_40px_120px_-50px_rgba(91,140,255,0.4)]">
            <ImagePlaceholder
              src={video.poster || undefined}
              alt="Presentation video poster"
              label="Add video poster"
              className="h-full w-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />

            {configured ? (
              <button
                ref={triggerRef}
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Play the presentation video"
                className="absolute inset-0 flex items-center justify-center"
              >
                <span className="flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full glass border border-white/25 transition-all duration-300 group-hover:scale-105 group-hover:border-stellar/70 group-hover:shadow-[0_0_60px_rgba(91,140,255,0.5)]">
                  <Play className="ml-1 h-7 w-7 sm:h-8 sm:w-8 fill-cream text-cream" aria-hidden />
                </span>
              </button>
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center">
                <span className="flex h-20 w-20 items-center justify-center rounded-full glass border border-white/20">
                  <Film className="h-7 w-7 text-silver" aria-hidden />
                </span>
                <p className="kicker text-mist">Presentation video coming soon</p>
              </div>
            )}
          </div>
        </Reveal>
      </div>

      <AnimatePresence>
        {open && configured && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={video.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 p-4 sm:p-10"
            onClick={close}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close video"
              className="absolute right-5 top-5 z-10 flex h-12 w-12 items-center justify-center rounded-full glass border border-white/20 text-cream transition-colors hover:border-stellar/70"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>

            <motion.div
              initial={reduce ? {} : { scale: 0.94, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={reduce ? {} : { scale: 0.96, y: 8 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="aspect-video w-full max-w-6xl overflow-hidden rounded-xl border hairline border bg-black"
              onClick={(e) => e.stopPropagation()}
            >
              {video.sourceType === "mp4" ? (
                <video
                  src={video.url}
                  poster={video.poster || undefined}
                  controls
                  autoPlay
                  className="h-full w-full"
                />
              ) : (
                <iframe
                  src={embedUrl(video) ?? undefined}
                  title={video.title}
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
