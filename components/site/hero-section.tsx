"use client";

import { useEffect, useRef, useState } from "react";
import { labInfo } from "@/lib/data";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

// Size and crop shared by the video and its last-frame image. The hero's
// size depends on the window's shape (`hero-full` in tailwind.config.ts):
// - at least 3:2: fills the whole window, cropping at most ~16% of the
//   video's width (the video is 16:9);
// - narrower: a 16:9 strip showing the whole video, uncropped.
const MEDIA_CLASS =
  "absolute inset-0 h-full w-full object-contain hero-full:object-cover";

export function HeroSection() {
  // The video plays once (2 s) and should then hold on its last frame.
  // Safari unloads a video once it is scrolled out of view and reloads it
  // from the start when it comes back: mid-play it replays, after the end it
  // shows the first frame. So as soon as it leaves the view, it is replaced
  // by a still image of its last frame (public/hero-last-frame.jpg —
  // re-export it if hero.mp4 changes). The swap happens only off screen,
  // so it is never seen; when the video ends in view it simply stays on its
  // last frame.
  const videoRef = useRef<HTMLVideoElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((e) => !e.isIntersecting)) setDone(true);
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const scrollToContent = () => {
    // Jump to the first section below the video.
    document
      ?.getElementById?.("home-content")
      ?.scrollIntoView?.({ behavior: "smooth" });
  };

  return (
    <section className="relative aspect-video hero-full:aspect-auto hero-full:h-[100svh] w-full overflow-hidden bg-[#050A14]">
      {/* Last frame as a still image. Downloaded in the background from the
          start (invisible) so it is ready by the time the video is swapped
          out; it only becomes visible after that swap. */}
      {/* eslint-disable-next-line @next/next/no-img-element -- must match the video's size and crop exactly */}
      <img
        src="/hero-last-frame.jpg"
        alt=""
        aria-hidden
        fetchPriority="low"
        className={`${MEDIA_CLASS} ${done ? "" : "opacity-0"}`}
      />

      {/* Video — removed once it leaves the view, so Safari has nothing to
          reload */}
      {!done && (
        <video
          ref={videoRef}
          className={MEDIA_CLASS}
          src="/hero.mp4"
          autoPlay
          muted
          playsInline
          preload="auto"
          // no `loop` — it plays once and holds on its last frame
        />
      )}

      {/* Slight scrim so the title stays readable over any frame */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050A14] via-transparent to-[#050A14]/30" />

      {/* Title */}
      {/* `pb` pushes the tagline up from the bottom edge — lower the `lg`
          value to move the tagline further down on desktop. */}
      <div className="relative z-10 flex h-full w-full items-end justify-center px-4 pb-[10%] lg:pb-[7%]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2, ease: "easeOut", delay: 1 }}
          className="text-center"
        >
          <p className="text-lg lg:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
            {labInfo?.tagline ?? ""}
          </p>
        </motion.div>
      </div>

      {/* Scroll-down cue — starts fading in at 1.5s, while the tagline above
          is still fading in (its delay 1s, duration 2s). Only opacity is
          animated so the -translate-x-1/2 centering class is left intact. */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 1.5 }}
        type="button"
        onClick={scrollToContent}
        aria-label="Scroll down to see more"
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 text-white/80 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 rounded-full p-2"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="block"
        >
          <ChevronDown size={30} strokeWidth={2} />
        </motion.span>
      </motion.button>
    </section>
  );
}