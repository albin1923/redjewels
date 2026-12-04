"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { DivisionKey, COMPANY_INFO } from "@/lib/data";
import { CrestMedallion } from "./Motion";

interface NavbarProps {
  division?: DivisionKey;
}

const NAV_CONFIG: Record<
  DivisionKey,
  {
    brandLight: string;
    brandBold: string;
    subtitle: string;
    logo: string;
    basePath: string;
    links: { label: string; href: string }[];
  }
> = {
  ventures: {
    brandLight: "RED JEWELS",
    brandBold: "VENTURES",
    subtitle: "KOTTAYAM · ESTD 2026",
    logo: "/images/red-jewels-ventures-logo.jpg",
    basePath: "/",
    links: [
      { label: "Home", href: "/" },
      { label: "Story", href: "/about" },
      { label: "Archive", href: "/gallery" },
      { label: "Contact", href: "/contact" },
    ],
  },
  mens: {
    brandLight: "MEN'S",
    brandBold: "FOOTBALL",
    subtitle: "RED JEWELS ACADEMY",
    logo: "/images/red-jewels-ventures-logo.jpg",
    basePath: "/mens-football",
    links: [
      { label: "Overview", href: "/mens-football" },
      { label: "Academy", href: "/mens-football/about" },
      { label: "Seasons", href: "/mens-football/seasons" },
      { label: "Honors", href: "/mens-football/achievements" },
      { label: "Trials", href: "/mens-football/contact" },
    ],
  },
  womens: {
    brandLight: "WOMEN'S",
    brandBold: "FOOTBALL",
    subtitle: "RFA KOTTAYAM",
    logo: "/images/red-jewels-womens-logo.jpg",
    basePath: "/womens-football",
    links: [
      { label: "Overview", href: "/womens-football" },
      { label: "Academy", href: "/womens-football/about" },
      { label: "Seasons", href: "/womens-football/seasons" },
      { label: "Honors", href: "/womens-football/achievements" },
      { label: "Trials", href: "/womens-football/contact" },
    ],
  },
  constructions: {
    brandLight: "RED JEWELS",
    brandBold: "BUILDERS",
    subtitle: "CIVIL & TURF INFRA",
    logo: "/images/red-jewels-ventures-logo.jpg",
    basePath: "/constructions",
    links: [
      { label: "Overview", href: "/constructions" },
      { label: "Practice", href: "/constructions/about" },
      { label: "Projects", href: "/constructions/projects" },
      { label: "Enquire", href: "/constructions/contact" },
    ],
  },
};

const PORTAL_LINKS = [
  { label: "HQ", href: "/" },
  { label: "Men's", href: "/mens-football" },
  { label: "Women's", href: "/womens-football" },
  { label: "Builders", href: "/constructions" },
];

export function Navbar({ division = "ventures" }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const cfg = NAV_CONFIG[division];

  const onScroll = useCallback(() => {
    setScrolled(window.scrollY > 24);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onScroll]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-zinc-800/90 glass-obsidian"
          : "border-b border-white/[0.06] bg-[#070709]/80 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-3 sm:px-8">
        {/* Crest & Wordmark */}
        <Link href={cfg.basePath} className="group flex items-center gap-3.5">
          <CrestMedallion
            src={cfg.logo}
            alt={`${cfg.brandLight} ${cfg.brandBold}`}
            size="sm"
            isWomens={division === "womens"}
          />
          <div>
            <div className="font-display text-sm tracking-tight leading-none">
              <span className="font-semibold text-zinc-400">{cfg.brandLight} </span>
              <span className="font-extrabold text-white">{cfg.brandBold}</span>
            </div>
            <p className="mt-1 font-mono-tech text-[9px] uppercase tracking-[0.28em] text-zinc-500">
              {cfg.subtitle}
            </p>
          </div>
        </Link>

        {/* Architectural Center Nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {cfg.links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`group relative py-2 font-mono-tech text-[11px] uppercase tracking-[0.2em] transition-colors ${
                  active ? "text-white font-semibold" : "text-zinc-400 hover:text-zinc-100"
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0 left-0 h-[2px] bg-red-600 transition-all duration-300 ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right: Portal Switcher + Bevel CTA */}
        <div className="hidden items-center gap-4 lg:flex">
          <div className="flex items-center border border-zinc-800 bg-zinc-950/70 p-0.5">
            {PORTAL_LINKS.map((p) => {
              const isDiv =
                (p.href === "/" && division === "ventures") ||
                (p.href === "/mens-football" && division === "mens") ||
                (p.href === "/womens-football" && division === "womens") ||
                (p.href === "/constructions" && division === "constructions");
              return (
                <Link
                  key={p.href}
                  href={p.href}
                  className={`px-2.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] transition ${
                    isDiv
                      ? "bg-zinc-800 text-white font-semibold"
                      : "text-zinc-500 hover:text-zinc-200"
                  }`}
                >
                  {p.label}
                </Link>
              );
            })}
          </div>

          <a
            href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="clip-bevel-sm inline-flex items-center gap-1.5 bg-red-600 px-4 py-2 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-red-500"
          >
            Connect
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
          className="border border-zinc-800 bg-zinc-900 p-2 text-zinc-200 transition hover:border-red-500/60 lg:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`overflow-hidden transition-all duration-300 lg:hidden ${
          open ? "max-h-[560px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="border-t border-zinc-800 glass-obsidian px-6 pb-8 pt-6">
          <div className="flex flex-col divide-y divide-zinc-800/70">
            {cfg.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`py-3.5 font-display text-base uppercase tracking-wide ${
                  pathname === link.href ? "font-bold text-red-400" : "text-zinc-300"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="mt-6 pt-4">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.25em] text-zinc-500">
              Switch Portal
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {[
                { label: "Ventures HQ", href: "/" },
                { label: "Men's Football", href: "/mens-football" },
                { label: "Women's RFA", href: "/womens-football" },
                { label: "Constructions", href: "/constructions" },
              ].map((p) => (
                <Link
                  key={p.href}
                  href={p.href}
                  className="border border-zinc-800 bg-zinc-900/80 px-3 py-2.5 text-center font-mono-tech text-[10px] uppercase tracking-[0.16em] text-zinc-300 transition hover:border-red-600"
                >
                  {p.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
