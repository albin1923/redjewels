import React from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, MessageCircle } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VizzHeading } from "@/components/VizzHeading";
import {
  AnimatedStat,
  CrestMedallion,
  DiamondDivider,
  Reveal,
  SpotlightCard,
} from "@/components/Motion";
import { EditorialVisionSpread, PortalTriptych } from "@/components/HomeShowcase";
import { COMPANY_INFO, GOOGLE_REVIEWS } from "@/lib/data";

export default function VenturesHomePage() {
  const tickerItems = [
    "RED JEWELS VENTURES PVT. LTD.",
    "KOTTAYAM, KERALA",
    "MEN'S FOOTBALL ACADEMY (U10–U19)",
    "WOMEN'S FOOTBALL ACADEMY · RFA KOTTAYAM",
    "SCHOLARSHIPS & ZERO DISCRIMINATION",
    "RED JEWELS BUILDERS & CONSTRUCTIONS",
    "AFFORDABLE QUALITY DREAM HOMES",
    "FIFA-GRADE SYNTHETIC TURF ARENAS",
  ];

  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100">
      <Navbar division="ventures" />

      {/* ACT 1 — EDITORIAL HERO */}
      <section className="editorial-hero relative min-h-[84vh] flex flex-col justify-between overflow-hidden border-b border-zinc-800/80">
        {/* Dramatic Atmospheric Backdrop */}
        <div className="absolute inset-0">
          <img
            src="/images/photos/constructions-hero.jpg"
            alt="Architecture and construction by Red Jewels Ventures"
            className="h-full w-full object-cover opacity-55 grayscale contrast-125 sepia"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#21170e]/65 via-[#21170e]/60 to-[#21170e]/90" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#21170e]/80 via-[#21170e]/45 to-[#21170e]/25" />
          <div className="absolute -right-24 top-10 h-[520px] w-[520px] rounded-full bg-amber-700/15 blur-[130px]" />
          <div className="absolute inset-0 bg-architectural-grid opacity-30" />
        </div>

        {/* Main Hero Composition */}
        <div className="relative mx-auto w-full max-w-[1440px] px-5 pt-16 pb-12 sm:px-8 sm:pt-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8 animate-fade-in-up">
              <div className="flex items-center gap-3">
                <span className="inline-block h-2 w-2 rotate-45 bg-red-600" />
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-zinc-400">
                  A home for sport, craft &amp; community · Kottayam, Kerala
                </p>
              </div>

              <h1 className="font-display mt-8 text-6xl font-normal leading-[0.9] tracking-[-0.045em] sm:text-8xl lg:text-[8.5rem]">
                <span className="text-metallic block">Red Jewels</span>
                <span className="font-serif-editorial mt-2 block text-5xl italic tracking-normal text-white sm:text-7xl lg:text-[7.2rem]">
                  Ventures
                </span>
              </h1>

              <div className="mt-8 grid gap-6 border-l border-red-600/80 pl-5 sm:max-w-2xl">
                <p className="text-base leading-relaxed text-zinc-300 sm:text-lg">
                  One parent company uniting <strong className="text-white">Men&apos;s</strong> &amp;{" "}
                  <strong className="text-white">Women&apos;s Football Academies</strong> with{" "}
                  <strong className="text-white">Red Jewels Builders &amp; Constructions</strong>{" "}
                  — built on inclusive opportunity and affordable quality.
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#portals"
                  className="clip-bevel-sm inline-flex items-center gap-2.5 bg-red-600 px-7 py-4 font-mono-tech text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-red-500"
                >
                  Explore Portals
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  href="/about"
                  className="hero-secondary-cta inline-flex items-center gap-2 border border-zinc-700 bg-zinc-900/60 px-7 py-4 font-mono-tech text-xs uppercase tracking-[0.18em] text-zinc-200 transition hover:border-zinc-400 hover:text-white"
                >
                  Our Vision &amp; Story
                </Link>
                <Link
                  href="/contact"
                  className="px-4 py-4 font-mono-tech text-xs uppercase tracking-[0.2em] text-zinc-400 transition hover:text-red-400"
                >
                  Contact Desk →
                </Link>
              </div>
            </div>

            {/* Right Framed Medallion */}
            <div className="flex flex-col items-center lg:col-span-4 lg:items-end animate-scale-in">
              <div className="relative flex flex-col items-center">
                <div className="animate-crest-aura pointer-events-none absolute -inset-6 rounded-full bg-radial from-red-600/25 via-zinc-500/10 to-transparent blur-2xl" />
                <CrestMedallion
                  src="/images/red-jewels-ventures-logo.jpg"
                  alt="Red Jewels Ventures Official Crest"
                  size="xl"
                />
                <div className="mt-6 flex items-center gap-6 border-t border-zinc-800 pt-4 text-center">
                  <div>
                    <p className="font-display text-xl font-bold text-white">
                      <AnimatedStat target={3} prefix="0" />
                    </p>
                    <p className="font-mono-tech text-[9px] uppercase tracking-[0.22em] text-zinc-500">
                      Portals
                    </p>
                  </div>
                  <span className="h-6 w-px bg-zinc-800" />
                  <div>
                    <p className="font-display text-xl font-bold text-red-500">
                      <AnimatedStat target={100} suffix="%" />
                    </p>
                    <p className="font-mono-tech text-[9px] uppercase tracking-[0.22em] text-zinc-500">
                      Inclusive
                    </p>
                  </div>
                  <span className="h-6 w-px bg-zinc-800" />
                  <div>
                    <p className="font-display text-xl font-bold text-zinc-200">4.9★</p>
                    <p className="font-mono-tech text-[9px] uppercase tracking-[0.22em] text-zinc-500">
                      Kottayam
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Index Strip */}
        <div className="relative border-t border-zinc-800/80 bg-[#0a0a0d]/90 backdrop-blur-md">
          <div className="mx-auto grid max-w-[1440px] divide-y divide-zinc-800/80 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {[
              { idx: "01", label: "Men's Football Academy", sub: "U10–U19 Residential & Scholarships", href: "/mens-football" },
              { idx: "02", label: "Women's Football (RFA)", sub: "Zero-Barrier KWL Pathway", href: "/womens-football" },
              { idx: "03", label: "Builders & Constructions", sub: "Dream Homes · Affordable Quality", href: "/constructions" },
            ].map((item) => (
              <Link
                key={item.idx}
                href={item.href}
                className="group flex items-center justify-between px-6 py-4 transition hover:bg-zinc-900/70"
              >
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-red-500">
                    {item.idx} · Portal
                  </p>
                  <p className="font-display mt-0.5 text-sm font-bold uppercase text-white">
                    {item.label}
                  </p>
                  <p className="text-[11px] text-zinc-500">{item.sub}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-zinc-600 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-red-500" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TICKER */}
      <div className="overflow-hidden border-b border-zinc-800/80 bg-[#101014] py-3">
        <div className="animate-marquee flex items-center gap-10">
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <span
              key={idx}
              className="font-mono-tech inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.26em] text-zinc-400"
            >
              <span className="inline-block h-1.5 w-1.5 rotate-45 bg-red-600" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ACT 2 — INTERACTIVE PORTAL TRIPTYCH */}
      <section id="portals" className="border-b border-zinc-800/80 bg-[#070709] py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <VizzHeading
                eyebrow="THREE ARMS · ONE UMBRELLA"
                lightText="VENTURE"
                boldText="PORTALS"
                italicAccent="kottayam"
                subtitle="Hover or select any division to expand its operational portal."
              />
              <Link
                href="/gallery"
                className="font-mono-tech self-start border border-zinc-700 bg-zinc-900/70 px-5 py-3 text-[11px] uppercase tracking-[0.2em] text-zinc-300 transition hover:border-red-500 hover:text-white"
              >
                Unified Archive →
              </Link>
            </div>
          </Reveal>

          <Reveal delay={100} className="mt-12">
            <PortalTriptych />
          </Reveal>
        </div>
      </section>

      {/* ACT 3 — EDITORIAL VISION & STORY SPREAD */}
      <section className="border-b border-zinc-800/80 bg-[#0c0c10] py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <Reveal>
            <VizzHeading
              eyebrow="HISTORY · MISSION · VISION"
              lightText="BUILT ON"
              boldText="ACCESS &"
              italicAccent="craft"
              subtitle="From Red Jewels Football Academy to a unified parent company serving athletes and homeowners across Kerala."
            />
          </Reveal>

          <Reveal delay={100} className="mt-12">
            <EditorialVisionSpread />
          </Reveal>
        </div>
      </section>

      {/* ACT 4 — ARCHITECTURAL SPOTLIGHT GRID */}
      <section className="border-b border-zinc-800/80 bg-[#070709] py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <Reveal>
            <DiamondDivider label="CORE CAPABILITIES" />
            <div className="mt-10">
              <VizzHeading
                lightText="DISCIPLINE"
                boldText="IN EVERY"
                italicAccent="detail"
                align="center"
              />
            </div>
          </Reveal>

          <div className="mt-12 grid gap-px bg-zinc-800/70 border border-zinc-800/80 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                num: "01",
                tag: "Football Pathway",
                title: "Pro-Level Development",
                desc: "Structured coaching & foundational pitch facilities elevating Kottayam players toward professional clubs.",
              },
              {
                num: "02",
                tag: "Zero Discrimination",
                title: "Scholarships & Fee Support",
                desc: "Open to every age and financial class — fee reductions and sponsorships so no child loses an opportunity.",
              },
              {
                num: "03",
                tag: "Sports Engineering",
                title: "FIFA-Grade Turf Arenas",
                desc: "Precision sub-base grading, French drainage, synthetic grass, and 4-mast stadium floodlighting.",
              },
              {
                num: "04",
                tag: "Red Jewels Builders",
                title: "Affordable Dream Homes",
                desc: "Helping families turn years of hard work into durable, quality-built homes within a realistic budget.",
              },
            ].map((srv, idx) => (
              <Reveal key={srv.num} delay={idx * 70}>
                <SpotlightCard className="h-full border-0 p-8">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs font-bold text-red-500">
                      {srv.num}
                    </span>
                    <span className="font-mono-tech text-[9px] uppercase tracking-[0.22em] text-zinc-500">
                      {srv.tag}
                    </span>
                  </div>
                  <h3 className="font-display mt-8 text-lg font-bold uppercase tracking-tight text-white">
                    {srv.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">{srv.desc}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ACT 5 — COMMUNITY VOICES */}
      <section className="border-b border-zinc-800/80 bg-[#0c0c10] py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <VizzHeading
                eyebrow="KOTTAYAM TESTIMONIALS"
                lightText="VOICES OF"
                boldText="TRUST"
              />
              <div className="font-mono-tech text-xs uppercase tracking-[0.2em] text-zinc-400">
                <span className="text-red-500">4.9 / 5.0</span> · Google Reviews
              </div>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {GOOGLE_REVIEWS.map((rev, i) => (
              <Reveal key={rev.id} delay={i * 90}>
                <SpotlightCard className="flex h-full flex-col justify-between p-8">
                  <div>
                    <span className="font-serif-editorial text-5xl leading-none text-red-600/60">
                      &ldquo;
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">{rev.text}</p>
                  </div>
                  <div className="mt-8 flex items-end justify-between border-t border-zinc-800 pt-4">
                    <div>
                      <p className="font-display text-sm font-bold text-white">{rev.author}</p>
                      <p className="mt-0.5 text-xs text-zinc-500">{rev.role}</p>
                    </div>
                    <span className="font-mono-tech text-[10px] text-zinc-600">{rev.date}</span>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ACT 6 — KOTTAYAM HQ & MAP */}
      <section className="bg-[#070709] py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between border border-zinc-800 bg-[#101014] p-8">
              <VizzHeading
                eyebrow="HEADQUARTERS"
                lightText="MANGANAM,"
                boldText="KOTTAYAM"
              />

              <div className="mt-8 space-y-5 border-t border-zinc-800 pt-6 text-sm text-zinc-300">
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-red-500">
                    Corporate Office
                  </p>
                  <p className="mt-1 flex items-start gap-2 text-zinc-200">
                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-zinc-500" />
                    <span>{COMPANY_INFO.hqAddress}</span>
                  </p>
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-red-500">
                    Football Academy Ground
                  </p>
                  <p className="mt-1 text-zinc-300">{COMPANY_INFO.academyAddress}</p>
                </div>
                <div className="flex flex-wrap gap-3 pt-3">
                  <a
                    href={`tel:${COMPANY_INFO.phoneVentures.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2 border border-zinc-700 bg-zinc-900 px-4 py-3 font-mono-tech text-xs text-white transition hover:border-red-500"
                  >
                    <Phone className="h-3.5 w-3.5 text-red-500" />
                    {COMPANY_INFO.phoneVentures}
                  </a>
                  <a
                    href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="clip-bevel-sm inline-flex items-center gap-2 bg-red-600 px-5 py-3 font-mono-tech text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-red-500"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="clip-bevel h-80 w-full overflow-hidden border border-zinc-800 bg-[#101014] lg:h-full min-h-[340px]">
                <iframe
                  title="Red Jewels Ventures Manganam Kottayam Map"
                  src={COMPANY_INFO.mapEmbedUrl}
                  className="h-full w-full border-0 grayscale invert contrast-125 opacity-80"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
