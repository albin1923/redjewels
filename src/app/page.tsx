import React from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, MessageCircle } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VizzHeading } from "@/components/VizzHeading";
import {
  DiamondDivider,
  Reveal,
  SpotlightCard,
} from "@/components/Motion";
import { EditorialVisionSpread, PortalTriptych } from "@/components/HomeShowcase";
import { COMPANY_INFO, GOOGLE_REVIEWS } from "@/lib/data";

export default function VenturesHomePage() {
  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100">
      <Navbar division="ventures" />

      <section className="site-hero border-b border-zinc-800/80">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="relative z-10 lg:col-span-7">
            <p className="site-kicker">Rooted in Kottayam · Red Jewels Ventures</p>
            <h1 className="site-hero-title mt-7 text-[4.25rem] leading-[0.82] sm:text-8xl lg:text-[8.4rem]">
              <span className="block">Where we</span>
              <span className="block text-red-600">play, build</span>
              <span className="block">and belong.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              One Kottayam family, building opportunity on the pitch and beyond it — through
              football academies for every player and homes made for real life.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#portals" className="site-action inline-flex items-center gap-3 px-6 py-3.5">
                Explore our ventures <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link
                href="/about"
                className="site-action site-action-secondary inline-flex items-center px-6 py-3.5"
              >
                Our story
              </Link>
            </div>
          </div>

          <div className="site-hero-collage relative mx-auto w-full max-w-[590px] pb-10 pl-5 sm:pl-10 lg:col-span-5 lg:pb-12 lg:pl-8">
            <div className="site-hero-image relative aspect-[4/4.5] overflow-hidden border border-zinc-700 bg-zinc-800">
              <img
                src="/images/photos/womens-training.jpg"
                alt="Young players taking part in an outdoor football practice"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="hero-quote absolute -left-1 bottom-0 z-10 w-[65%] bg-red-600 p-5 text-white sm:p-6">
              <p className="font-display text-xs font-bold uppercase tracking-[0.16em] text-white/75">
                More than a game
              </p>
              <p className="mt-1 font-display text-3xl font-bold uppercase leading-[0.95] text-white sm:text-4xl">
                A future in motion.
              </p>
            </div>
            <div className="absolute -right-1 bottom-5 z-10 hidden w-[34%] border-[5px] border-white bg-white shadow-sm sm:block">
              <img
                src="/images/photos/constructions-residential.jpg"
                alt="A completed Red Jewels residential project"
                className="aspect-[1.15] w-full object-cover grayscale"
              />
              <p className="px-2 py-1.5 font-display text-xs font-bold uppercase tracking-wide text-zinc-800">
                Built to belong
              </p>
            </div>
            <p className="absolute right-0 top-3 font-display text-xs font-bold uppercase tracking-[0.16em] text-zinc-500 [writing-mode:vertical-rl]">
              Sport / Community / Craft
            </p>
          </div>
        </div>

        <div className="border-t border-zinc-800 bg-white">
          <div className="mx-auto grid max-w-[1440px] divide-y divide-zinc-800 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8">
            {[
              { idx: "01", label: "Men's Football Academy", sub: "U10–U19 · Pathways & scholarships", href: "/mens-football" },
              { idx: "02", label: "Women's Football · RFA", sub: "A place to play. A path to progress.", href: "/womens-football" },
              { idx: "03", label: "Builders & Constructions", sub: "Homes and sports spaces, made well.", href: "/constructions" },
            ].map((item) => (
              <Link
                key={item.idx}
                href={item.href}
                className="group flex items-center justify-between gap-4 py-5 transition-colors hover:bg-zinc-100 sm:px-5"
              >
                <div>
                  <p className="site-index">{item.idx}</p>
                  <p className="mt-1 font-display text-xl font-bold uppercase leading-none text-zinc-900 sm:text-2xl">
                    {item.label}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500 sm:text-sm">{item.sub}</p>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-red-600 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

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
