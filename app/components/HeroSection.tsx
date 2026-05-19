"use client";

import { useEffect, useRef } from "react";

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    const isMobile = window.innerWidth < 768;

    const START_TIME = 2;
    const END_TIME = 7;

    if (isMobile) {
      // iOS Safari can't reliably scrub — autoplay with manual loop handles the animation
      const onTimeUpdate = () => {
        if (video.currentTime >= END_TIME) {
          video.currentTime = START_TIME;
        }
      };
      video.addEventListener("timeupdate", onTimeUpdate);
      video.currentTime = START_TIME;
      video.play().catch(() => {});
      return () => video.removeEventListener("timeupdate", onTimeUpdate);
    }

    // Desktop: two modes — "play" when at the top, "scrub" while scrolling through
    let animatedTime = START_TIME;
    let targetTime = START_TIME;
    let scrubMode = false;
    let rafId: number;

    // fastSeek is non-standard but much smoother for scrubbing
    const seek = (t: number) => {
      const v = video as HTMLVideoElement & { fastSeek?: (t: number) => void };
      try {
        if (v.fastSeek) v.fastSeek(t);
        else v.currentTime = t;
      } catch {
        // unready video can throw — ignore
      }
    };

    // Loop within the 2–7s window during play mode
    const onTimeUpdate = () => {
      if (!scrubMode && video.currentTime >= END_TIME) {
        video.currentTime = START_TIME;
      }
    };
    video.addEventListener("timeupdate", onTimeUpdate);

    // Play the video from START_TIME; timeupdate loops it at END_TIME
    const playFromStart = () => {
      scrubMode = false;
      animatedTime = START_TIME;
      video.currentTime = START_TIME;
      video.play().catch(() => {});
    };

    // Tick only applies lerp when in scrub mode; otherwise video plays freely
    const tick = () => {
      if (scrubMode) {
        animatedTime += (targetTime - animatedTime) * 0.1;
        seek(animatedTime);
      }
      rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      const scrolledInto = Math.max(0, -rect.top);
      const progress = Math.min(1, scrolledInto / section.offsetHeight);

      if (progress === 0) {
        // Scrolled back to top — switch to play mode and restart
        if (scrubMode) playFromStart();
        return;
      }

      // Entering scrub mode — pause and sync lerp from current playback position
      if (!scrubMode) {
        scrubMode = true;
        video.pause();
        animatedTime = video.currentTime;
      }

      targetTime = START_TIME + progress * (END_TIME - START_TIME);

      // Fade gradient overlay in during the last 20% of scroll
      if (overlayRef.current) {
        overlayRef.current.style.opacity = String(
          Math.max(0, (progress - 0.8) / 0.2)
        );
      }
    };

    playFromStart();
    window.addEventListener("scroll", onScroll, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      video.removeEventListener("timeupdate", onTimeUpdate);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Keyboard skip link — invisible until focused */}
      <a
        href="#digest"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-ink focus:text-paper focus:font-sans focus:text-sm focus:font-medium"
      >
        Skip to today&apos;s digest
      </a>

      <section
        ref={sectionRef}
        aria-label="Animated intro — scroll to begin"
        className="relative h-screen w-full overflow-hidden bg-paper"
      >
        <video
          ref={videoRef}
          src="/videos/newspaper.mp4"
          preload="auto"
          playsInline
          muted
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/*
          Gradient fade to page background.
          - Mobile: always visible (opacity-100) so the looping video dissolves into the masthead.
          - Desktop: starts at opacity-0, scroll-driven to opacity-1 in the final 20%.
        */}
        <div
          ref={overlayRef}
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[40vh] pointer-events-none opacity-100 md:opacity-0"
          style={{ background: "linear-gradient(to bottom, transparent, #FAF7F2)" }}
        />
      </section>
    </>
  );
}
