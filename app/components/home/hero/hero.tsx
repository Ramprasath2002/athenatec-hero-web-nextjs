"use client";
import HeroCarousel from "./HeroCarousel";
import "./hero.scss";
import { useEffect, useState, useRef } from "react";
import { logos } from "@/app/components/ClientLogos";
import Image from "next/image";
import { Building2, Globe2, MapPin, UsersRound } from "lucide-react";

const statItems = [
  {
    title: "Founded",
    value: 2011,
    subtitle: "15+ years experience",
    icon: Building2,
  },
  {
    title: "Team Strength",
    value: 200,
    suffix: "+",
    subtitle: "Industry experts",
    icon: UsersRound,
  },
  {
    title: "Global HQ",
    value: "USA",
    subtitle: "California",
    icon: Globe2,
  },
  {
    title: "Delivery Centers",
    value: "India & Portugal",
    subtitle: "Bangalore, Hyderabad, Chennai, Trichy & Porto",
    icon: MapPin,
  },
];

export default function HeroSection() {
  const [cloneMarquee, setCloneMarquee] = useState(false);

  useEffect(() => {
    const scheduleClone = () => {
      const requestIdle =
        window.requestIdleCallback ?? ((callback) => window.setTimeout(callback, 1));
      const cancelIdle =
        window.cancelIdleCallback ?? ((id) => window.clearTimeout(id));
      const idleId = requestIdle(() => setCloneMarquee(true));

      return () => cancelIdle(idleId);
    };

    if (document.readyState === "complete") {
      return scheduleClone();
    }

    let cleanup: void | (() => void);
    const onLoad = () => {
      cleanup = scheduleClone();
    };

    window.addEventListener("load", onLoad, { once: true });
    return () => {
      window.removeEventListener("load", onLoad);
      cleanup?.();
    };
  }, []);

  const marqueeLogos = cloneMarquee ? [...logos, ...logos] : logos;

  return (
    <>
      <section className="relative overflow-hidden bg-[#f5fafd] pt-[72px] lg:flex lg:min-h-[100dvh] lg:flex-col">
        <div className="relative lg:flex lg:flex-1 lg:flex-col">
          <HeroCarousel />
        </div>

        <div className="relative overflow-hidden border-t border-[#dbe9f3] bg-[#f5fafd] py-3 text-[#15356e] shadow-[0_-8px_24px_rgba(28,69,132,0.06)] sm:py-3.5">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(23,172,228,0.10),transparent_65%),linear-gradient(120deg,rgba(255,255,255,0.85),rgba(234,246,253,0.6))]" />
          <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-[#17ace4]/60 to-transparent" />
          <div className="container relative z-10 mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
            <div className="mb-2.5 flex items-center justify-center text-center sm:mb-3">
              <h2 className="text-balance text-sm font-bold tracking-tight text-[#15356e] sm:text-lg">
                A Decade of Delivering Manufacturing Excellence
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4 lg:gap-4">
              {statItems.map((item) => (
                <MetricCard
                  key={item.title}
                  title={item.title}
                  value={item.value}
                  suffix={item.suffix}
                  subtitle={item.subtitle}
                  icon={item.icon}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative bg-white py-16 overflow-hidden">
        <div className="mx-auto px-6 mb-8">
          <h3 className="text-center text-lg text-gray-600 font-bold">
            Trusted by Global Manufacturing Leaders
          </h3>
        </div>

        <div className="relative overflow-hidden w-full">
          <div className={`marquee-track ${cloneMarquee ? "is-animated" : ""}`}>
            {marqueeLogos.map((logo, i) => (
              <div
                key={`${logo.src}-${i}`}
                className="relative h-[88px] w-[160px] shrink-0"
                aria-hidden={i >= logos.length}
              >
                <Image
                  src={logo.src}
                  alt={i >= logos.length ? "" : logo.name}
                  width={160}
                  height={88}
                  sizes="160px"
                  className="h-full w-full object-contain opacity-80"
                  loading="lazy"
                  quality={75}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
type MetricCardProps = {
  title: string;
  value: number | string;
  suffix?: string;
  subtitle: string;
  icon: React.ElementType;
};

function MetricCard({
  title,
  value,
  suffix = "",
  subtitle,
  icon: Icon,
}: MetricCardProps) {
  const isNumeric = typeof value === "number";
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (!isNumeric || !ref.current) return;

    const animateCount = () => {
      const duration = 1500;
      const startTime = performance.now();

      const update = (currentTime: number) => {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        setCount(Math.floor(progress * value));

        if (progress < 1) {
          requestAnimationFrame(update);
        }
      };

      requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          animateCount();
          setHasAnimated(true);
        }
      },
      { threshold: 0.5 },
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasAnimated, isNumeric, value]);

  const displayValue = isNumeric ? `${count}${suffix}` : value;
  const isLongText = !isNumeric && value.length > 8;

  return (
    <div
      ref={ref}
      className="card-hover-stabilized group relative flex flex-col justify-between rounded-xl border border-[#d6e6f3] bg-white/95 p-3 text-left shadow-[0_6px_18px_rgba(21,53,110,0.06)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#17ace4]/65 hover:bg-white hover:shadow-[0_12px_26px_rgba(21,53,110,0.12)] sm:p-3.5"
    >
      <div className="absolute inset-x-4 top-0 h-[2.5px] rounded-b-full bg-gradient-to-r from-[#17ace4] to-[#1c4584] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="mb-1.5 flex items-center justify-between gap-2">
        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5f6b7c] sm:text-[11px]">
          {title}
        </p>
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#eaf8fe] to-[#d9f0fc] text-[#1c4584] ring-1 ring-[#17ace4]/25 transition-all duration-300 group-hover:from-[#17ace4] group-hover:to-[#1c4584] group-hover:text-white group-hover:ring-[#17ace4] sm:h-8 sm:w-8">
          <Icon size={15} strokeWidth={2.2} />
        </div>
      </div>

      <div>
        <p
          className={`font-bold leading-tight tracking-tight text-[#15356e] ${
            isLongText ? "text-base sm:text-lg" : "text-xl sm:text-2xl"
          }`}
        >
          {displayValue}
        </p>
        <p className="mt-0.5 truncate text-[11px] font-medium leading-snug text-[#4a5b70] sm:text-xs" title={subtitle}>
          {subtitle}
        </p>
      </div>
    </div>
  );
}
