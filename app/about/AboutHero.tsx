"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ChevronsRight, Pause, Play } from "lucide-react";
import { internalHref } from "@/lib/seo";

export default function AboutHero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => {});
      setIsPaused(false);
    } else {
      video.pause();
      setIsPaused(true);
    }
  };

  return (
    <section className="relative mt-[72px] flex min-h-[58vh] w-full items-center overflow-hidden bg-[#020a24] text-white sm:min-h-[70vh] lg:min-h-[calc(100vh-72px)]">
      <video
        ref={videoRef}
        src="/assets/videos/about-us-video.mp4"
        poster="/assets/images/aboutus.webp"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-[linear-gradient(90deg,rgba(2,7,33,0.78)_0%,rgba(2,10,36,0.44)_50%,rgba(2,10,36,0.14)_100%)]"
      />

      <div className="relative z-20 flex w-full max-w-5xl flex-col items-start gap-4 px-6 py-20 text-left sm:px-12 lg:ml-14 lg:px-16">
        <h1 className="max-w-3xl text-[41px] font-bold leading-[43px] tracking-tight text-white">
          About Us
        </h1>

        <p className="max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg md:text-xl">
          Delivering innovative solutions that drive measurable business growth.
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-4">
          <Link
            href={internalHref("/contact")}
            className="inline-flex items-center gap-2 rounded-lg bg-[#1c4584] px-6 py-3 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(28,69,132,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#17ace4] hover:shadow-[0_8px_24px_rgba(23,172,228,0.45)] sm:text-base"
          >
            <span>Contact Us</span>
            <ChevronsRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={togglePlayback}
            aria-label={isPaused ? "Play background video" : "Pause background video"}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#081a3a]/60 text-white backdrop-blur-sm transition-all duration-200 hover:border-white/50 hover:bg-white/15"
          >
            {isPaused ? (
              <Play className="h-4 w-4 translate-x-0.5" />
            ) : (
              <Pause className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
