import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VizzHeading } from "@/components/VizzHeading";
import { CrestMedallion, DiamondDivider, Reveal, SpotlightCard } from "@/components/Motion";
import { COMPANY_INFO } from "@/lib/data";

export const metadata = {
  title: "Our Story & Vision",
  description:
    "About Red Jewels Ventures Pvt. Ltd., our history, vision, mission, scholarships, and affordable quality construction in Kottayam, Kerala.",
};

export default function AboutPage() {
  const milestones = [
    {
      step: "CHAPTER 01",
      title: "Red Jewels Football Academy",
      detail:
        "Began on the pitch in Kottayam as Red Jewels Football Academy, building strong community recognition and a respected sporting identity.",
    },
    {
      step: "CHAPTER 02",
      title: "Contracting & Women's RFA Wing",
      detail:
        "Family civil contract work earned government registration under the trusted Red Jewels name, alongside the dedicated Women's Academy (RFA Kottayam).",
    },
    {
      step: "CHAPTER 03 · 2026",
      title: "Red Jewels Ventures Pvt. Ltd.",
      detail:
        "All arms — Men's Academy, Women's Academy, and Builders & Constructions — united under one parent company led by Joji John.",
    },
  ];

  const visionCards = [
    {
      index: "01",
      badge: "Ventures Mission",
      title: "One Umbrella, One Parent Company",
      body: COMPANY_INFO.venturesMission,
    },
    {
      index: "02",
      badge: "Ventures Vision",
      title: "Becoming a Quality Brand",
      body: COMPANY_INFO.venturesVision,
    },
    {
      index: "03",
      badge: "Football Vision & Mission",
      title: "Pro Pathways Without Barriers",
      body: COMPANY_INFO.footballVision,
    },
    {
      index: "04",
      badge: "Builders Vision",
      title: "Dream Homes Within Budget",
      body: COMPANY_INFO.buildersVision,
    },
  ];

  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100">
      <Navbar division="ventures" />

      {/* STORY HEADER */}
      <section className="relative overflow-hidden border-b border-zinc-800/80 py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-50" />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8">
          <Reveal>
            <VizzHeading
              eyebrow="HISTORY &amp; MANDATE"
              lightText="THE RED JEWELS"
              boldText="STORY"
              italicAccent="kottayam"
              subtitle="HOW A FOOTBALL ACADEMY GREW INTO A PARENT ENTERPRISE FOR SPORT &amp; CONSTRUCTION"
              size="xl"
            />
          </Reveal>

          <div className="mt-14 grid gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-7 border border-zinc-800 bg-[#101014] p-7 sm:p-10 space-y-6 text-sm sm:text-base leading-relaxed text-zinc-300">
              <div className="flex items-center gap-4 border-b border-zinc-800 pb-6">
                <CrestMedallion
                  src="/images/red-jewels-ventures-logo.jpg"
                  alt="Red Jewels Crest"
                  size="md"
                />
                <div>
                  <p className="font-display text-base font-bold uppercase text-white">
                    {COMPANY_INFO.name}
                  </p>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-zinc-500">
                    Founder: {COMPANY_INFO.founder} · Manganam, Kottayam
                  </p>
                </div>
              </div>

              <p>{COMPANY_INFO.history}</p>

              <blockquote className="border-l-2 border-red-600 pl-5 font-serif-editorial text-2xl italic text-zinc-100">
                &ldquo;{COMPANY_INFO.brandNameReason}&rdquo;
              </blockquote>
            </Reveal>

            <Reveal
              delay={120}
              className="clip-bevel lg:col-span-5 flex flex-col justify-between border border-zinc-800 bg-[#121217] p-7 sm:p-10 space-y-6"
            >
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.26em] text-red-400">
                  Inclusive Sporting Pledge
                </p>
                <h3 className="font-display mt-3 text-2xl font-bold uppercase leading-tight text-white">
                  Zero Discrimination.{" "}
                  <span className="font-serif-editorial font-normal italic lowercase text-red-400">
                    every child
                  </span>{" "}
                  Deserves A Pitch.
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                  Our football academies welcome athletes of any age, class, and financial
                  background. Through fee reductions, scholarships, and sponsorships, we ensure no
                  child in Kottayam misses an opportunity to grow toward professional football.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 border-t border-zinc-800 pt-6">
                <Link
                  href="/mens-football/contact"
                  className="clip-bevel-sm bg-red-600 px-5 py-3 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-red-500"
                >
                  Men&apos;s Trials
                </Link>
                <Link
                  href="/womens-football/contact"
                  className="border border-zinc-700 bg-zinc-900 px-5 py-3 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-zinc-200 transition hover:border-red-500"
                >
                  Women&apos;s Trials (RFA)
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="border-b border-zinc-800/80 bg-[#0c0c10] py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <Reveal>
            <VizzHeading
              eyebrow="CORE MANDATE"
              lightText="VISION &"
              boldText="MISSION"
              subtitle="EVERY DIVISION OPERATING WITH CLEAR PURPOSE UNDER ONE PARENT UMBRELLA"
            />
          </Reveal>

          <div className="mt-12 grid gap-px bg-zinc-800/70 border border-zinc-800/80 md:grid-cols-2">
            {visionCards.map((card, i) => (
              <Reveal key={card.title} delay={i * 70}>
                <SpotlightCard className="h-full border-0 p-8 sm:p-10">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs font-bold text-red-500">
                      {card.index}
                    </span>
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                      {card.badge}
                    </span>
                  </div>
                  <h3 className="font-display mt-6 text-xl font-bold uppercase text-white sm:text-2xl">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">{card.body}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MILESTONES */}
      <section className="bg-[#070709] py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <Reveal>
            <DiamondDivider label="TIMELINE" />
            <div className="mt-10">
              <VizzHeading lightText="GROUP" boldText="EVOLUTION" />
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {milestones.map((m, idx) => (
              <Reveal key={m.step} delay={idx * 90}>
                <SpotlightCard className="h-full p-8">
                  <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.24em] text-red-500">
                    {m.step}
                  </span>
                  <h3 className="font-display mt-4 text-xl font-bold text-white">{m.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">{m.detail}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              href="/gallery"
              className="clip-bevel-sm inline-flex items-center gap-2 bg-red-600 px-6 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-red-500"
            >
              Explore Archive
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/constructions"
              className="border border-zinc-700 bg-zinc-900 px-6 py-3.5 font-mono-tech text-xs uppercase tracking-[0.18em] text-zinc-200 transition hover:border-zinc-400"
            >
              Visit Builders Portal
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
