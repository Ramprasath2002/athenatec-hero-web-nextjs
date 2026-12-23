"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Database,
  FileDiff,
  Pause,
  Play,
  Smartphone,
  Terminal,
} from "lucide-react";
import Link from "next/link";

const DEFAULT_SLIDE_INTERVAL_MS = 5000;
const PORTUGAL_SLIDE_INTERVAL_MS = 13000;

type HeroSlideHighlight = {
  title: string;
  icon: "eco" | "migrator" | "scripting" | "mobility";
};

type HeroSlide = {
  id?: string;
  title: string;
  subtitle?: string;
  desc?: string;
  cta: string;
  link?: string;
  image: string;
  video?: string;
  imageClassName?: string;
  highlights?: HeroSlideHighlight[];
};

function getTitleVariant(title: string) {
  const wordCount = title.trim().split(/\s+/).length;
  const characterCount = title.length;

  if (characterCount >= 52 || wordCount >= 7) {
    return "very-long";
  }

  if (characterCount >= 34 || wordCount >= 5) {
    return "long";
  }

  return "default";
}

const slides: HeroSlide[] = [
  {
    title: "Digitizing the Manufacturing Enterprise Since 2011",
    desc: "Leveraging deep expertise to enhance partnerships and drive long-term manufacturing success.",
    cta: "Discuss your manufacturing roadmap",
    link: "/contact",
    image: "/assets/images/DME.webp",
  },
  {
    title: "Siemens Alliance Partner",
    desc: "Experienced in implementing and upgrading Opcenter MES across versions, from Camstar 3.2 to Opcenter 2410, ensuring seamless transitions and optimized performance.",
    cta: "Siemens Opcenter MES implementation",
    link: "/siemens-opcenter-mes",
    image: "/assets/images/siemencealliance01.webp",
    video: "/assets/videos/siemens-alliance-hero.mp4",
  },
 
  {
    title: "Purpose Built Manufacturing Accelerators for Opcenter Execution",
    desc: "Extend your MES beyond standard functionality with purpose-built accelerators that improve engineering change management, Shopfloor productivity, quality validation, and operational efficiency—without replacing your existing MES.",
    cta: "Explore Our Accelerators",
    link: "/accelerators",
    image: "/assets/images/AMA.webp",
    highlights: [
      { title: "ECO Redliner", icon: "eco" },
      { title: "Master Data Migrator", icon: "migrator" },
      { title: "Automation Scripting Tool", icon: "scripting" },
      { title: "Shop Floor Mobility Accelerator", icon: "mobility" },
    ],
  },
  {
    title: "FabOrchestrator.AI",
    subtitle: "A Smarter Way to Implement.\nA Faster Way to Upgrade.",
    desc: "Harness the power of AI to streamline MES implementations and upgrades, reduce complexity and accelerate your journey towards smarter manufacturing.",
    cta: "FabOrchestrator AI",
    link: "/faborchestrator",
    image: "/assets/images/faborchestrator-banner.jpg",
  },
  {
    title: "Expertise in MES, PLM, ERP & More",
    desc: "Specialized in MES, PLM, ERP, CMMS, and smart factory analytics.",
    cta: "Explore MES consulting services",
    link: "/solutions/mes",
    image: "/assets/images/mlsandpls.webp",
  },
  {
    title: "About Us",
    desc: "Athena is an Industry 4.0 Enterprise Manufacturing Solutions provider, assisting companies and driving their Industry 4.0 roadmap, centered on Digital Transformation.",
    cta: "Meet our manufacturing experts",
    link: "/about",
    image: "/assets/images/aboutus.webp",
  },

  // {
  //   title: "Gain End-to-End Visibility in Medical Device Manufacturing",
  //   desc: "Watch the on-demand webinar to learn how manufacturers achieve visibility, compliance, and operational excellence.",
  //   cta: "Download Now",
  //   image: "/assets/images/MDM.webp",
  // },

  // {
  //   title: "Eyelit Implementation Partner",
  //   desc: "As an official Eyelit Technologies partner, Athena delivers expertise in deploying Eyelit MES and Equipment Connect across semiconductor, solar, LED/laser diode, and medical device industries.",
  //   cta: "Eyelit",
  //   link: "/eyelit",
  //   image: "/assets/images/eyelitsbanner.webp",
  // },

];

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [renderDeferredSlides, setRenderDeferredSlides] = useState(false);
  const total = slides.length;
  const activeSlide = slides[index];
  const titleVariant = getTitleVariant(activeSlide.title);
  const contentShellClassName = `hero-carousel__content-shell mx-auto sm:mx-0 ${titleVariant === "very-long"
    ? "hero-carousel__content-shell--very-wide"
    : titleVariant === "long"
      ? "hero-carousel__content-shell--wide"
      : ""
    }`;
  const titleClassName = `hero-carousel__title mb-3 sm:mb-5 ${titleVariant === "very-long"
    ? "hero-carousel__title--very-long"
    : titleVariant === "long"
      ? "hero-carousel__title--long"
      : ""
    }`;

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const isSwiping = useRef(false);
  const videoRefs = useRef<Record<number, HTMLVideoElement | null>>({});

  const changeSlide = (newIndex: number) => {
    setFade(false);
    setTimeout(() => {
      setIndex(newIndex);
      setFade(true);
    }, 300);
  };

  const prev = () => changeSlide(index === 0 ? total - 1 : index - 1);
  const next = () => changeSlide(index === total - 1 ? 0 : index + 1);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    isSwiping.current = false;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;

    const deltaX = e.touches[0].clientX - touchStartX.current;
    const deltaY = e.touches[0].clientY - touchStartY.current;

    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 8) {
      isSwiping.current = true;
      e.preventDefault();
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || !isSwiping.current) return;

    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    const SWIPE_THRESHOLD = 50;

    if (deltaX < -SWIPE_THRESHOLD) {
      next();
    } else if (deltaX > SWIPE_THRESHOLD) {
      prev();
    }

    touchStartX.current = null;
    touchStartY.current = null;
    isSwiping.current = false;
  };

  useEffect(() => {
    Object.entries(videoRefs.current).forEach(([slideIdx, videoEl]) => {
      if (!videoEl) return;
      if (Number(slideIdx) === index) {
        if (videoEl.currentTime > 0) {
          videoEl.currentTime = 0;
        }
        if (!isPaused) {
          videoEl.play().catch(() => {});
        }
      } else {
        videoEl.pause();
      }
    });
  }, [index]);

  useEffect(() => {
    const activeVideo = videoRefs.current[index];
    if (activeVideo) {
      if (isPaused) {
        activeVideo.pause();
      } else {
        activeVideo.play().catch(() => {});
      }
    }

    if (isPaused || activeSlide.video) {
      return;
    }

    const slideInterval =
      activeSlide.id === "portugal-expansion"
        ? PORTUGAL_SLIDE_INTERVAL_MS
        : DEFAULT_SLIDE_INTERVAL_MS;

    const timer = setTimeout(() => {
      changeSlide(index === total - 1 ? 0 : index + 1);
    }, slideInterval);
    return () => clearTimeout(timer);
  }, [index, total, isPaused, activeSlide.id, activeSlide.video]);

  useEffect(() => {
    const scheduleDeferredImages = () => {
      const requestIdle =
        window.requestIdleCallback ?? ((callback) => window.setTimeout(callback, 1));
      const cancelIdle =
        window.cancelIdleCallback ?? ((id) => window.clearTimeout(id));
      const idleId = requestIdle(() => setRenderDeferredSlides(true));

      return () => cancelIdle(idleId);
    };

    if (document.readyState === "complete") {
      return scheduleDeferredImages();
    }

    let cleanup: void | (() => void);
    const onLoad = () => {
      cleanup = scheduleDeferredImages();
    };

    window.addEventListener("load", onLoad, { once: true });
    return () => {
      window.removeEventListener("load", onLoad);
      cleanup?.();
    };
  }, []);

  return (
    <>
      <section
        className={`hero-carousel relative flex min-h-[42dvh] w-full items-center overflow-hidden sm:min-h-[48dvh] md:min-h-[52dvh] lg:min-h-0 lg:flex-1 ${activeSlide.id === "portugal-expansion" ? "hero-carousel--portugal" : ""
          }`}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{ touchAction: "pan-y" }}
      >
        <div className="absolute inset-0 bg-[#020a24]">
          {slides.map((slide, i) => {
            const shouldRender = i === 0 || i === index || renderDeferredSlides;

            if (!shouldRender) return null;

            if (slide.video) {
              return (
                <video
                  key={i}
                  ref={(el) => {
                    videoRefs.current[i] = el;
                  }}
                  src={slide.video}
                  poster={slide.image}
                  autoPlay={i === index}
                  muted
                  playsInline
                  preload="auto"
                  onEnded={() => {
                    if (i === index) {
                      next();
                    }
                  }}
                  className={`hero-carousel__image ${slide.imageClassName ?? ""} absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-in-out ${
                    i === index ? "opacity-100 z-10" : "opacity-0 z-0"
                  }`}
                />
              );
            }

            return (
              <Image
                key={i}
                src={slide.image}
                alt={slide.title}
                fill
                priority={i === 0}
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "low"}
                sizes="100vw"
                quality={95}
                unoptimized={slide.id === "portugal-expansion"}
                className={`hero-carousel__image ${slide.imageClassName ?? ""} object-cover transition-opacity duration-700 ease-in-out ${i === index ? "opacity-100 z-10" : "opacity-0 z-0"
                  }`}
              />
            );
          })}
          <div className="hero-carousel__scrim absolute inset-0 z-20" />
        </div>

        <div
          className={`relative z-30 flex w-full flex-col gap-6 px-4 transition-opacity duration-500 sm:px-8 md:px-10 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-14 ${fade ? "opacity-100" : "opacity-0"
            }`}
        >
          <div className={contentShellClassName}>
            <h1 className={titleClassName}>{renderSlideTitle(activeSlide)}</h1>

            {activeSlide.subtitle && (
              <p className="mb-2 text-lg font-bold tracking-wide text-[#bae6fd] sm:mb-3 sm:text-xl md:text-2xl">
                {activeSlide.subtitle.split("\n").map((line, lineIndex) => (
                  <span key={lineIndex} className="block">
                    {line}
                  </span>
                ))}
              </p>
            )}

            {renderSlideDescription(activeSlide)}

            {activeSlide.link ? (
              activeSlide.link.startsWith("http") ? (
                <a
                  href={activeSlide.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-carousel__cta cta-btn relative inline-flex cursor-pointer overflow-hidden rounded-xl px-5 py-2.5 text-sm font-semibold text-white sm:px-7 sm:py-3 sm:text-base md:px-8"
                >
                  <span className="relative z-10">{activeSlide.cta}</span>
                  <span className="shine" />
                </a>
              ) : (
                <Link
                  href={activeSlide.link}
                  className="hero-carousel__cta cta-btn relative inline-flex cursor-pointer overflow-hidden rounded-xl px-5 py-2.5 text-sm font-semibold text-white sm:px-7 sm:py-3 sm:text-base md:px-8"
                >
                  <span className="relative z-10">{activeSlide.cta}</span>
                  <span className="shine" />
                </Link>
              )
            ) : null}
          </div>

          {activeSlide.highlights && activeSlide.highlights.length > 0 && (
            <div className="hidden w-full max-w-[520px] shrink-0 grid-cols-2 gap-4 md:grid lg:mr-8 lg:max-w-[560px] lg:gap-5 xl:mr-12">
              {activeSlide.highlights.map((item, highlightIdx) => {
                const Icon =
                  item.icon === "eco"
                    ? FileDiff
                    : item.icon === "migrator"
                      ? Database
                      : item.icon === "scripting"
                        ? Terminal
                        : Smartphone;

                return (
                  <Link
                    key={`${index}-${item.title}`}
                    href={activeSlide.link ?? "/accelerators"}
                    style={{ animationDelay: `${140 + highlightIdx * 120}ms` }}
                    className="hero-carousel__popup-card group relative flex items-center gap-3.5 overflow-hidden rounded-xl border border-[#17ace4]/40 bg-[linear-gradient(135deg,rgba(6,24,60,0.84),rgba(4,16,42,0.74))] px-5 py-4.5 text-left shadow-[0_14px_32px_rgba(2,10,36,0.48)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#38bdf8] hover:shadow-[0_16px_36px_rgba(23,172,228,0.32)] sm:py-5"
                  >
                    <span className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#38bdf8]/65 to-transparent" />
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#17ace4]/25 to-[#1c4584]/55 text-[#38bdf8] ring-1 ring-[#17ace4]/40 shadow-[0_0_16px_rgba(23,172,228,0.22)] transition-all duration-300 group-hover:from-[#17ace4] group-hover:to-[#1c4584] group-hover:text-white group-hover:shadow-[0_0_22px_rgba(23,172,228,0.5)]">
                      <Icon size={20} strokeWidth={2.1} />
                    </span>
                    <span className="text-base font-semibold leading-snug text-white transition-colors duration-200 group-hover:text-[#bae6fd] sm:text-[17px]">
                      {item.title}
                    </span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        <div className="hero-carousel__controls absolute bottom-4 right-4 z-40 inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-white/90 px-2 py-1.5 shadow-[0_10px_28px_rgba(21,53,110,0.28)] backdrop-blur-md sm:bottom-6 sm:right-8">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#1c4584] transition-colors duration-200 hover:bg-[#17ace4]/15 hover:text-[#15356e]"
          >
            <ChevronLeft size={18} strokeWidth={2.4} />
          </button>

          <button
            type="button"
            onClick={() => setIsPaused((current) => !current)}
            aria-label={isPaused ? "Play slider" : "Pause slider"}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-[#1c4584] to-[#17ace4] text-white shadow-[0_4px_12px_rgba(23,172,228,0.4)] transition-all duration-200 hover:brightness-110"
          >
            {isPaused ? (
              <Play size={15} strokeWidth={2.4} className="translate-x-0.5" />
            ) : (
              <Pause size={15} strokeWidth={2.4} />
            )}
          </button>

          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#1c4584] transition-colors duration-200 hover:bg-[#17ace4]/15 hover:text-[#15356e]"
          >
            <ChevronRight size={18} strokeWidth={2.4} />
          </button>
        </div>

        <div className="hero-carousel__dots absolute bottom-4 left-1/2 z-40 flex -translate-x-1/2 gap-2 sm:bottom-6 sm:gap-3">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => changeSlide(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`cursor-pointer rounded-full transition-all duration-300 ${i === index
                ? "h-2.5 w-6 bg-white shadow-[0_0_6px_rgba(255,255,255,0.7)] sm:w-7"
                : "h-2.5 w-2.5 bg-white/40 hover:bg-white/70"
                }`}
            />
          ))}
        </div>
      </section>
    </>
  );
}

function renderSlideTitle(slide: HeroSlide) {
  if (slide.id === "portugal-expansion") {
    return (
      <span className="flex flex-col items-start">
        <span>{slide.title}</span>
      </span>
    );
  }

  return slide.title.split(/(Faborchestrator(?:\.AI)?)/gi).map((part, i) =>
    part.toLowerCase().startsWith("faborchestrator") ? (
      <span key={i} style={{ color: "#f5c718" }}>
        {part}
      </span>
    ) : (
      part
    ),
  );
}

function renderSlideDescription(slide: HeroSlide) {
  if (!slide.desc) return null;

  return <p className="hero-carousel__desc mb-5 sm:mb-7">{slide.desc}</p>;
}
