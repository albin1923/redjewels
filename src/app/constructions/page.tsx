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

      <section className="division-hero border-b border-zinc-800/80 bg-white">
        <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
          <div className="relative z-10 py-14 sm:py-20 lg:col-span-7 lg:py-24">
            <p className="site-kicker">Red Jewels Builders · Kottayam</p>
            <h1 className="site-hero-title mt-7 text-6xl leading-[0.85] sm:text-8xl lg:text-[7.5rem]">
              <span className="block">Made for</span>
              <span className="block text-red-600">real life.</span>
            </h1>
            <p className="mt-4 font-display text-2xl font-semibold uppercase tracking-wide text-zinc-500 sm:text-3xl">
              Homes · Commercial · Turf
            </p>
            <p className="mt-6 max-w-xl border-l-4 border-red-600 pl-5 text-sm leading-relaxed text-zinc-400 sm:text-base">
              A house is a lifelong dream built through years of hard work. We deliver quality
              residential homes, commercial complexes, and synthetic football turf arenas across
              Manganam, Kalathipady, and Central Kerala within an affordable budget.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/constructions/projects"
                className="site-action inline-flex items-center gap-2 px-6 py-3.5"
              >
                View our work <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/constructions/contact"
                className="site-action site-action-secondary inline-flex items-center px-6 py-3.5"
              >
                Talk to our team
              </Link>
            </div>
          </div>
          <div className="division-hero-art relative min-h-[300px] overflow-hidden border-l-4 border-red-600 bg-zinc-200 lg:col-span-5 lg:min-h-[590px]">
            <img
              src="/images/photos/constructions-hero.jpg"
              alt="A Red Jewels construction project in progress"
              className="absolute inset-0 h-full w-full object-cover grayscale"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-white/95 p-4 sm:p-5">
              <p className="font-display text-xl font-bold uppercase text-zinc-900 sm:text-2xl">
                Quality, made tangible.
              </p>
              <p className="mt-1 text-xs text-zinc-500 sm:text-sm">
                Built with care in Manganam, Kottayam.
              </p>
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
