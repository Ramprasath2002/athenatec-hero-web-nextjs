"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import HeaderMenu from "./HeaderMenu";
import Image from "next/image";
import { internalHref } from "@/lib/seo";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateHeaderState = () => {
      setScrolled(window.scrollY > 8);
    };

    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateHeaderState);
    };
  }, []);

  useEffect(() => {
    const isDesktop = () => window.innerWidth >= 900;
    const apply = () => {
      document.body.style.overflow = !isDesktop() && mobileOpen ? "hidden" : "";
    };
    apply();
    window.addEventListener("resize", apply);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("resize", apply);
    };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header
      className={[
        "fixed top-0 z-50 w-full bg-white border-b border-[#d5e5f2] transition-all duration-300",
        scrolled
          ? "shadow-[0_8px_30px_rgba(21,53,110,0.15)]"
          : "shadow-[0_4px_20px_rgba(21,53,110,0.10)]",
      ].join(" ")}
    >
      <div className="h-[3px] w-full bg-gradient-to-r from-[#1c4584] via-[#17ace4] to-[#1c4584]" />
      <div className="mx-auto flex h-[69px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center">
          <div className="relative h-11 w-[210px] sm:h-12 sm:w-[235px] min-[1180px]:h-14 min-[1180px]:w-[280px]">
            <Image
              src="/assets/logo/Athenatec-Logo.png"
              alt="Athena Technology Solutions"
              fill
              sizes="(max-width: 899px) 210px, (max-width: 1179px) 235px, 280px"
              className="object-contain object-left"
              priority
              quality={90}
            />
          </div>
        </Link>

        <nav className="hidden min-[900px]:flex items-center gap-0 min-[1180px]:gap-1 text-[13px] min-[1180px]:text-[14.5px] font-semibold text-[#15356e] transition-colors duration-300">
          <NavLink href="/about">About</NavLink>
          <NavLink href="/accelerators">
            <span className="min-[1180px]:hidden">Accelerators</span>
            <span className="hidden min-[1180px]:inline">
              Athena Accelerators
            </span>
          </NavLink>

          <HeaderMenu variant="desktop" />

          <NavLink href="/careers">Career</NavLink>

          <RegionToggle />

          <Link
            href={internalHref("/contact")}
            className="ml-2 min-[1180px]:ml-3 inline-flex items-center whitespace-nowrap rounded-lg bg-[#1c4584] px-3.5 min-[1180px]:px-5 py-2.5 text-[13px] min-[1180px]:text-sm font-semibold text-white transition-all duration-200 hover:bg-[#17ace4] hover:shadow-[0_4px_14px_rgba(23,172,228,0.4)]"
          >
            <span className="min-[1180px]:hidden">Contact</span>
            <span className="hidden min-[1180px]:inline">Contact Us</span>
          </Link>
        </nav>

        <button
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
          className="relative z-50 flex h-9 w-9 flex-col items-center justify-center rounded-lg min-[900px]:hidden transition-colors hover:bg-[#1c4584]/8"
        >
          <span
            className={`absolute h-[2.5px] w-[22px] rounded-full bg-[#15356e] transition-all duration-300 ease-[cubic-bezier(.23,1,.32,1)] ${
              mobileOpen ? "rotate-45 translate-y-0" : "-translate-y-[6px]"
            }`}
          />
          <span
            className={`absolute h-[2.5px] w-[22px] rounded-full bg-[#15356e] transition-all duration-300 ease-[cubic-bezier(.23,1,.32,1)] ${
              mobileOpen ? "opacity-0 scale-x-0" : "opacity-100"
            }`}
          />
          <span
            className={`absolute h-[2.5px] w-[22px] rounded-full bg-[#15356e] transition-all duration-300 ease-[cubic-bezier(.23,1,.32,1)] ${
              mobileOpen ? "-rotate-45 translate-y-0" : "translate-y-[6px]"
            }`}
          />
        </button>
      </div>

      <div
        className={[
          "min-[900px]:hidden",
          "bg-white border-t border-gray-100",
          "overflow-hidden transition-all duration-300 ease-[cubic-bezier(.23,1,.32,1)]",
          mobileOpen
            ? "max-h-[calc(100dvh-72px)] opacity-100"
            : "max-h-0 opacity-0 pointer-events-none",
        ].join(" ")}
      >
        <nav
          className="flex flex-col gap-0 px-5 py-4 text-[15px] text-gray-700
                        max-h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain"
        >
          <MobileNavLink href="/about" onClick={closeMobile}>
            About
          </MobileNavLink>
          <MobileNavLink href="/accelerators" onClick={closeMobile}>
            Athena Accelerators
          </MobileNavLink>

          <HeaderMenu variant="mobile" onNavigate={closeMobile} />

          <MobileNavLink href="/careers" onClick={closeMobile}>
            Career
          </MobileNavLink>

          <div className="mt-3 pt-1">
            <RegionToggle mobile onNavigate={closeMobile} />
          </div>

          <div className="mt-3 pb-2">
            <Link
              href={internalHref("/contact")}
              onClick={closeMobile}
              className="flex w-full items-center justify-center rounded-xl
                         bg-[#1c4584] py-3 text-sm font-semibold text-white
                         transition hover:bg-[#17ace4]"
            >
              Contact Us
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}

function RegionToggle({
  transparent = false,
  mobile = false,
  onNavigate,
}: {
  transparent?: boolean;
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const usaUrl = "https://athenatec-hero-web-nextjs.vercel.app/";
  const europeUrl = "https://athenatec-cmf-web-nextjs.vercel.app/";

  return (
    <div
      role="group"
      aria-label="Region site switcher"
      className={[
        "inline-flex items-center rounded-full border border-[#c7daea] bg-[#eef5fb] p-0.5 text-xs font-semibold transition-colors duration-200",
        mobile ? "w-full justify-center p-1" : "ml-1.5 min-[1180px]:ml-2",
      ].join(" ")}
    >
      <a
        href={usaUrl}
        onClick={onNavigate}
        aria-current="page"
        className={[
          "whitespace-nowrap rounded-full bg-[#1c4584] px-2.5 py-1.5 text-white shadow-sm transition-all duration-200",
          mobile ? "flex-1 text-center text-[13px] py-2" : "",
        ].join(" ")}
      >
        USA
      </a>
      <a
        href={europeUrl}
        onClick={onNavigate}
        className={[
          "whitespace-nowrap rounded-full px-2.5 py-1.5 text-[#15356e] transition-all duration-200 hover:text-[#17ace4]",
          mobile ? "flex-1 text-center text-[13px] py-2" : "",
        ].join(" ")}
      >
        Europe
      </a>
    </div>
  );
}

function NavLink({
  href,
  children,
  transparent = false,
  className = "",
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  transparent?: boolean;
  children: React.ReactNode;
}) {
  const colorClasses = transparent
    ? "text-white/90 hover:text-white hover:bg-white/10"
    : "text-[#15356e] hover:text-[#1c4584] hover:bg-[#1c4584]/8";

  const classes = `relative whitespace-nowrap px-2 min-[1180px]:px-3 py-2 rounded-lg transition-colors duration-150
                 ${colorClasses}
                 after:absolute after:bottom-1 after:left-2 after:right-2 after:h-[2px]
                 after:rounded-full after:bg-[#17ace4] after:scale-x-0 after:origin-left
                 after:transition-transform after:duration-200
                 hover:after:scale-x-100 ${className}`;

  if (href.startsWith("http")) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link href={internalHref(href)} className={classes}>
      {children}
    </Link>
  );
}

function MobileNavLink({
  href,
  onClick,
  children,
}: {
  href: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={internalHref(href)}
      onClick={onClick}
      className="flex items-center py-3.5 border-b border-gray-100 font-medium
                 text-gray-700 hover:text-[#1c4584] transition-colors duration-150"
    >
      {children}
    </Link>
  );
}
