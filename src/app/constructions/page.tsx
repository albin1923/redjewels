"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Home } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VizzHeading } from "@/components/VizzHeading";
import {
  DiamondDivider,
  LightboxData,
  LightboxModal,
  Reveal,
  SpotlightCard,
} from "@/components/Motion";
import { COMPANY_INFO } from "@/lib/data";
import { useVenturesStore } from "@/lib/store";

export default function ConstructionsHomePage() {
  const { projects } = useVenturesStore();
  const [selected, setSelected] = useState<LightboxData | null>(null);

  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100">
      <Navbar division="constructions" />

      {/* Editorial Hero */}
      <section className="relative overflow-hidden border-b border-zinc-800/80">
        <div className="absolute inset-0">
          <img
            src="/images/photos/constructions-hero.jpg"
            alt="Red Jewels Constructions"
            className="h-full w-full object-cover opacity-25 grayscale contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070709] via-[#070709]/85 to-[#070709]/40" />
          <div className="absolute -right-24 top-0 h-[440px] w-[440px] rounded-full bg-red-600/15 blur-[120px]" />
          <div className="absolute inset-0 bg-architectural-grid opacity-55" />
        </div>

        <div className="relative mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28">
          <div className="max-w-3xl space-y-6 animate-fade-in-up">
            <div className="flex items-center gap-3">
              <span className="inline-block h-2 w-2 rotate-45 bg-red-600" />
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.3em] text-zinc-400">
                constructions.redjewelsventures.com · KOTTAYAM
              </p>
            </div>

            <h1 className="font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              <span className="text-metallic">RED JEWELS </span>
              <span className="text-ruby-facet">BUILDERS</span>
              <span className="font-serif-editorial ml-3 text-4xl font-normal italic lowercase text-zinc-300 sm:text-6xl">
                &amp; turf
              </span>
            </h1>

            <p className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-zinc-400">
              AFFORDABLE QUALITY DREAM HOMES · COMMERCIAL RCC · FIFA-GRADE TURF ARENAS
            </p>

            <p className="border-l-2 border-red-600 pl-5 text-sm sm:text-base leading-relaxed text-zinc-300">
              A house is a lifelong dream built through years of hard work. We deliver quality
              residential homes, commercial complexes, and synthetic football turf arenas across
              Manganam, Kalathipady, and Central Kerala within an affordable budget.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/constructions/projects"
                className="clip-bevel-sm inline-flex items-center gap-2 bg-red-600 px-6 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-red-500"
              >
                View Portfolio
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/constructions/contact"
                className="border border-zinc-700 bg-zinc-900/70 px-6 py-3.5 font-mono-tech text-xs uppercase tracking-[0.18em] text-zinc-200 transition hover:border-zinc-400 hover:text-white"
              >
                Request Budget Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Builders Vision Band */}
      <section className="border-b border-zinc-800/80 bg-[#0c0c10] py-10">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="clip-bevel grid gap-6 border border-zinc-800 bg-[#111116] p-7 sm:p-9 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-9 flex items-start gap-4">
              <Home className="mt-1 h-6 w-6 shrink-0 text-red-500" />
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-red-400">
                  Builders&apos; Vision · Quality Within Reach
                </p>
                <h2 className="font-display mt-1 text-xl font-bold uppercase text-white">
                  Dream Homes Built With{" "}
                  <span className="font-serif-editorial font-normal italic lowercase text-red-400">
                    affordable
                  </span>{" "}
                  Quality
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {COMPANY_INFO.buildersVision}
                </p>
              </div>
            </div>
            <div className="lg:col-span-3 flex lg:justify-end">
              <Link
                href="/constructions/about"
                className="clip-bevel-sm inline-flex items-center gap-2 border border-zinc-700 bg-zinc-900 px-5 py-3 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-200 transition hover:border-red-500 hover:text-white"
              >
                Our Practice
                <ArrowUpRight className="h-3.5 w-3.5 text-red-400" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Disciplines */}
      <section className="border-b border-zinc-800/80 bg-[#070709] py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <DiamondDivider label="DISCIPLINES" />
          <div className="mt-12 grid gap-px bg-zinc-800/70 border border-zinc-800/80 md:grid-cols-3">
            {[
              {
                num: "01",
                title: "Affordable Dream Homes",
                desc: "End-to-end architectural execution, transparent BOQ pricing, RCC framing, and turnkey finishing in Kottayam.",
              },
              {
                num: "02",
                title: "Sports Turf Infrastructure",
                desc: "Sub-base grading, perforated drainage, FIFA-grade artificial grass, and 4-mast LED floodlights.",
              },
              {
                num: "03",
                title: "Structural Civil Works",
                desc: "Government-registered contracting, deep foundation piling, retaining walls, and institutional civil builds.",
              },
            ].map((c, idx) => (
              <Reveal key={c.num} delay={idx * 80}>
                <SpotlightCard className="h-full border-0 p-8">
                  <span className="font-mono-tech text-xs font-bold text-red-500">{c.num}</span>
                  <h3 className="font-display mt-5 text-xl font-bold uppercase text-white">
                    {c.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">{c.desc}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="bg-[#0c0c10] py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <VizzHeading eyebrow="PORTFOLIO" lightText="SELECTED" boldText="PROJECTS" />
            <Link
              href="/constructions/projects"
              className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-red-400 transition hover:text-white"
            >
              All Projects →
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {projects.slice(0, 4).map((p, idx) => (
              <Reveal key={p.id} delay={idx * 70}>
                <button
                  type="button"
                  onClick={() =>
                    setSelected({
                      title: p.title,
                      subtitle: `${p.category} · ${p.area}`,
                      badge: `${p.status} · ${p.year}`,
                      image: p.image,
                      description: p.summary,
                      location: p.location,
                    })
                  }
                  className="group w-full text-left"
                >
                  <SpotlightCard className="clip-bevel overflow-hidden">
                    <div className="relative h-60 bg-zinc-950 overflow-hidden">
                      <img
                        src={p.image}
                        alt={p.title}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#101014] via-transparent to-black/30" />
                      <span className="font-mono-tech absolute left-4 top-4 border border-red-500/40 bg-black/75 px-3 py-1 text-[10px] uppercase tracking-widest text-red-300 backdrop-blur-md">
                        {p.status} · {p.year}
                      </span>
                    </div>
                    <div className="p-7">
                      <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.2em] text-red-400">
                        {p.category} · {p.area}
                      </p>
                      <h3 className="font-display mt-2 text-lg font-bold text-white">{p.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-400">{p.summary}</p>
                    </div>
                  </SpotlightCard>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <LightboxModal item={selected} onClose={() => setSelected(null)} />
      <Footer />
    </div>
  );
}
