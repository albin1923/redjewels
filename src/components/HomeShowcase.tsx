"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { COMPANY_INFO, GROUP_PILLARS, SUBDIVISIONS } from "@/lib/data";
import { CrestMedallion } from "./Motion";

export function PortalTriptych() {
  const [activeKey, setActiveKey] = useState<(typeof SUBDIVISIONS)[number]["key"]>("mens");

  return (
    <div className="flex flex-col gap-3 lg:h-[540px] lg:flex-row lg:gap-2">
      {SUBDIVISIONS.map((sub) => {
        const isActive = activeKey === sub.key;
        const isWomens = sub.key === "womens";

        return (
          <div
            key={sub.key}
            onMouseEnter={() => setActiveKey(sub.key)}
            onClick={() => setActiveKey(sub.key)}
            className={`portal-card group relative flex cursor-pointer flex-col justify-between overflow-hidden border transition-all duration-700 ease-out ${
              isActive
                ? "min-h-[380px] border-red-600/60 bg-[#0d0d11] lg:min-h-0 lg:flex-[2.3]"
                : "min-h-[200px] border-zinc-800 bg-[#0b0b0e] lg:min-h-0 lg:flex-1"
            }`}
          >
            {/* Background Photography */}
            <img
              src={sub.image}
              alt={sub.name}
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                isActive
                  ? "scale-105 opacity-45 grayscale-0"
                  : "scale-100 opacity-20 grayscale group-hover:opacity-30"
              }`}
            />
            <div
              className={`absolute inset-0 transition-opacity duration-500 ${
                isActive
                  ? "bg-gradient-to-t from-[#070709] via-[#070709]/65 to-[#070709]/30"
                  : "bg-gradient-to-t from-[#070709] via-[#070709]/80 to-[#070709]/60"
              }`}
            />

            {/* Top Bar */}
            <div className="relative z-10 flex items-center justify-between p-6">
              <div className="flex items-center gap-3">
                <span
                  className={`font-mono-tech text-xs font-semibold ${
                    isActive ? "text-red-500" : "text-zinc-500"
                  }`}
                >
                  {sub.index}
                </span>
                <span className="h-3 w-px bg-zinc-700" />
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                  {sub.subdomain}
                </span>
              </div>

              <CrestMedallion
                src={sub.logo}
                alt={sub.shortName}
                size="sm"
                isWomens={isWomens}
              />
            </div>

            {/* Bottom Content */}
            <div className="relative z-10 p-6 sm:p-8">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-red-400">
                {sub.established}
              </p>

              <h3
                className={`font-display mt-2 uppercase leading-tight tracking-tight text-white transition-all duration-300 ${
                  isActive ? "text-2xl sm:text-4xl" : "text-xl sm:text-2xl text-zinc-300"
                }`}
              >
                {sub.name}
              </h3>

              {/* Expanded Details */}
              <div
                className={`overflow-hidden transition-all duration-500 ${
                  isActive ? "mt-4 max-h-72 opacity-100" : "max-h-0 opacity-0 lg:max-h-0"
                }`}
              >
                <p className="flex items-center gap-1.5 font-mono-tech text-[11px] text-zinc-400">
                  <MapPin className="h-3.5 w-3.5 text-red-500" />
                  {sub.location}
                </p>

                <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-300">
                  {sub.summary}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-800/90 pt-5">
                  <div className="flex gap-6">
                    {sub.stats.map((st) => (
                      <div key={st.label}>
                        <p className="font-mono-tech text-[9px] uppercase tracking-[0.2em] text-zinc-500">
                          {st.label}
                        </p>
                        <p className="mt-0.5 text-xs font-semibold text-white">{st.value}</p>
                      </div>
                    ))}
                  </div>

                  <Link
                    href={sub.path}
                    onClick={(e) => e.stopPropagation()}
                    className="clip-bevel-sm inline-flex items-center gap-2 bg-red-600 px-5 py-2.5 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-red-500"
                  >
                    Enter Portal
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {!isActive && (
                <div className="mt-4 hidden items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-zinc-500 lg:flex">
                  <span>Inspect Division</span>
                  <ArrowUpRight className="h-3 w-3" />
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function EditorialVisionSpread() {
  const [activeIdx, setActiveIdx] = useState(0);

  const pillars = [
    {
      ...GROUP_PILLARS[0],
      image: "/images/photos/womens-hero.jpg",
      quote: "One parent company, bringing every venture under one unified standard.",
      detail: COMPANY_INFO.history,
      ctaLabel: "Read Group Story",
      ctaHref: "/about",
    },
    {
      ...GROUP_PILLARS[1],
      image: "/images/photos/womens-match.jpg",
      quote: "Not one child loses an opportunity — regardless of class or budget.",
      detail: COMPANY_INFO.footballVision,
      ctaLabel: "Scholarship Trials",
      ctaHref: "/womens-football/contact",
    },
    {
      ...GROUP_PILLARS[2],
      image: "/images/photos/mens-training.jpg",
      quote: "Raising Kottayam footballers toward professional clubs and state honours.",
      detail: COMPANY_INFO.footballMission,
      ctaLabel: "Men's Pathway",
      ctaHref: "/mens-football",
    },
    {
      ...GROUP_PILLARS[3],
      image: "/images/photos/constructions-residential.jpg",
      quote: "A house is a lifelong dream — built with quality within an affordable budget.",
      detail: COMPANY_INFO.buildersVision,
      ctaLabel: "Builders & Turf",
      ctaHref: "/constructions",
    },
  ];

  const current = pillars[activeIdx];

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12 items-stretch">
      {/* Left Interactive Index */}
      <div className="lg:col-span-5 flex flex-col justify-between">
        <div className="divide-y divide-zinc-800/90 border-y border-zinc-800/90">
          {pillars.map((p, idx) => {
            const isSel = idx === activeIdx;
            return (
              <button
                key={p.code}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`group flex w-full items-start gap-5 py-5 text-left transition-all ${
                  isSel ? "pl-3 border-l-2 border-l-red-600 bg-zinc-900/40" : "hover:pl-2"
                }`}
              >
                <span
                  className={`font-mono-tech pt-1 text-xs font-semibold transition-colors ${
                    isSel ? "text-red-500" : "text-zinc-600 group-hover:text-zinc-400"
                  }`}
                >
                  {p.code}
                </span>
                <div className="flex-1">
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-zinc-500">
                    {p.badge}
                  </p>
                  <p
                    className={`font-display mt-1 text-lg uppercase tracking-tight transition-colors ${
                      isSel ? "text-white" : "text-zinc-400 group-hover:text-zinc-200"
                    }`}
                  >
                    {p.title}
                  </p>
                </div>
                <ArrowUpRight
                  className={`mt-1 h-4 w-4 transition ${
                    isSel ? "text-red-500 opacity-100" : "text-zinc-700 opacity-0 group-hover:opacity-100"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div className="mt-8 border-l border-zinc-700 pl-5">
          <p className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-zinc-500">
            Why &ldquo;Red Jewels&rdquo;
          </p>
          <p className="mt-2 text-xs leading-relaxed text-zinc-400">
            {COMPANY_INFO.brandNameReason}
          </p>
        </div>
      </div>

      {/* Right Editorial Canvas */}
      <div className="lg:col-span-7">
        <div
          key={current.code}
          className="clip-bevel relative flex h-full min-h-[420px] flex-col justify-between overflow-hidden border border-zinc-800 bg-[#111115] animate-fade-in"
        >
          <div className="relative h-56 overflow-hidden bg-black sm:h-64">
            <img
              src={current.image}
              alt={current.title}
              className="editorial-vision-image h-full w-full object-cover opacity-75 transition duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111115] via-[#111115]/30 to-transparent" />
            <span className="font-mono-tech absolute left-6 top-5 border border-white/15 bg-black/70 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-red-400 backdrop-blur-md">
              {current.code} · {current.scope}
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-between p-6 sm:p-9">
            <div>
              <blockquote className="font-serif-editorial text-2xl italic leading-snug text-white sm:text-3xl">
                &ldquo;{current.quote}&rdquo;
              </blockquote>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300">{current.detail}</p>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-zinc-800 pt-5">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                Red Jewels Mandate
              </span>
              <Link
                href={current.ctaHref}
                className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.18em] text-red-400 transition hover:text-white"
              >
                {current.ctaLabel}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
