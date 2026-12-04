"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Trophy,
  Calendar,
  MapPin,
  Phone,
  MessageCircle,
  HeartHandshake,
} from "lucide-react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { VizzHeading } from "./VizzHeading";
import {
  CrestMedallion,
  DiamondDivider,
  LightboxData,
  LightboxModal,
  Reveal,
  SpotlightCard,
} from "./Motion";
import { EnquiryForm } from "./EnquiryForm";
import { COMPANY_INFO } from "@/lib/data";
import { useVenturesStore } from "@/lib/store";

export interface AcademyConfig {
  division: "mens" | "womens";
  basePath: string;
  subdomain: string;
  brandLight: string;
  brandBold: string;
  eyebrow: string;
  tagline: string;
  heroImage: string;
  logo: string;
  location: string;
  aboutLead: string;
  programs: { code: string; title: string; detail: string }[];
}

export function FootballPortalHome({ cfg }: { cfg: AcademyConfig }) {
  const { seasons, achievements } = useVenturesStore();
  const divSeasons = seasons.filter((s) => s.division === cfg.division).slice(0, 2);
  const divAchievements = achievements.filter((a) => a.division === cfg.division);
  const [activeAch, setActiveAch] = useState<LightboxData | null>(null);

  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100">
      <Navbar division={cfg.division} />

      {/* Editorial Hero */}
      <section className="relative overflow-hidden border-b border-zinc-800/80">
        <div className="absolute inset-0">
          <img
            src={cfg.heroImage}
            alt={`${cfg.brandLight} ${cfg.brandBold}`}
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070709] via-[#070709]/80 to-[#070709]/40" />
          <div className="absolute -right-24 top-0 h-[440px] w-[440px] rounded-full bg-red-600/15 blur-[120px]" />
          <div className="absolute inset-0 bg-architectural-grid opacity-55" />
        </div>

        <div className="relative mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-6 animate-fade-in-up">
              <div className="flex items-center gap-3">
                <span className="inline-block h-2 w-2 rotate-45 bg-red-600" />
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.3em] text-zinc-400">
                  {cfg.eyebrow} · {cfg.subdomain}
                </p>
              </div>

              <h1 className="font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
                <span className="text-metallic">{cfg.brandLight} </span>
                <span className="text-ruby-facet">{cfg.brandBold}</span>
              </h1>

              <p className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-zinc-400">
                {cfg.tagline}
              </p>

              <p className="max-w-2xl border-l-2 border-red-600 pl-5 text-sm sm:text-base leading-relaxed text-zinc-300">
                {cfg.aboutLead}
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href={`${cfg.basePath}/seasons`}
                  className="clip-bevel-sm inline-flex items-center gap-2 bg-red-600 px-6 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-red-500"
                >
                  View Seasons
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href={`${cfg.basePath}/contact`}
                  className="border border-zinc-700 bg-zinc-900/70 px-6 py-3.5 font-mono-tech text-xs uppercase tracking-[0.18em] text-zinc-200 transition hover:border-zinc-400 hover:text-white"
                >
                  Trials &amp; Scholarships
                </Link>
              </div>
            </div>

            <div className="flex flex-col items-center lg:col-span-4 lg:items-end animate-scale-in">
              <CrestMedallion
                src={cfg.logo}
                alt="Academy Crest"
                size="xl"
                isWomens={cfg.division === "womens"}
              />
              <p className="font-mono-tech mt-5 text-[10px] uppercase tracking-[0.24em] text-zinc-500">
                Parent: Red Jewels Ventures
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Inclusivity & Scholarship Band */}
      <section className="border-b border-zinc-800/80 bg-[#0c0c10] py-10">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="clip-bevel grid gap-6 border border-zinc-800 bg-[#111116] p-7 sm:p-9 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8 flex items-start gap-4">
              <HeartHandshake className="mt-1 h-6 w-6 shrink-0 text-red-500" />
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-red-400">
                  Academy Vision · Football Without Discrimination
                </p>
                <h2 className="font-display mt-1 text-xl font-bold uppercase text-white">
                  Fee Reductions, Scholarships &amp;{" "}
                  <span className="font-serif-editorial font-normal italic lowercase text-red-400">
                    sponsorships
                  </span>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {COMPANY_INFO.footballVision}
                </p>
              </div>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                href={`${cfg.basePath}/contact`}
                className="clip-bevel-sm inline-flex items-center gap-2 border border-red-500/40 bg-red-600/15 px-5 py-3 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.18em] text-red-300 transition hover:bg-red-600 hover:text-white"
              >
                Apply For Support
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="border-b border-zinc-800/80 bg-[#070709] py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <Reveal>
            <VizzHeading
              eyebrow="DEVELOPMENT PATHWAY"
              lightText="TRAINING"
              boldText="SQUADS"
              italicAccent="kottayam"
            />
          </Reveal>
          <div className="mt-12 grid gap-px bg-zinc-800/70 border border-zinc-800/80 md:grid-cols-3">
            {cfg.programs.map((p, idx) => (
              <Reveal key={p.code} delay={idx * 80}>
                <SpotlightCard className="h-full border-0 p-8">
                  <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.2em] text-red-500">
                    {p.code}
                  </span>
                  <h3 className="font-display mt-5 text-xl font-bold uppercase text-white">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">{p.detail}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Seasons & Honors */}
      <section className="bg-[#0c0c10] py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 grid gap-10 lg:grid-cols-2">
          <div>
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <h2 className="font-display text-xl uppercase tracking-tight">
                <span className="text-zinc-400">RECENT </span>
                <span className="font-extrabold text-white">SEASONS</span>
              </h2>
              <Link
                href={`${cfg.basePath}/seasons`}
                className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-red-400 transition hover:text-white"
              >
                All Seasons →
              </Link>
            </div>
            <div className="mt-6 space-y-4">
              {divSeasons.map((s) => (
                <SpotlightCard key={s.id} className="p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs font-semibold text-red-400">
                      {s.season}
                    </span>
                    <span className="border border-red-500/35 bg-red-600/10 px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-widest text-red-300">
                      {s.position}
                    </span>
                  </div>
                  <h3 className="font-display mt-3 text-base font-bold text-white">
                    {s.squad} · {s.league}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{s.highlight}</p>
                </SpotlightCard>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <h2 className="font-display text-xl uppercase tracking-tight">
                <span className="text-zinc-400">KEY </span>
                <span className="font-extrabold text-white">HONORS</span>
              </h2>
              <Link
                href={`${cfg.basePath}/achievements`}
                className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-red-400 transition hover:text-white"
              >
                All Honors →
              </Link>
            </div>
            <div className="mt-6 space-y-4">
              {divAchievements.slice(0, 2).map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() =>
                    setActiveAch({
                      title: a.title,
                      subtitle: a.competition,
                      badge: a.year,
                      image: a.image,
                      description: a.detail,
                      location: "Kottayam, Kerala",
                    })
                  }
                  className="w-full text-left"
                >
                  <SpotlightCard className="flex gap-4 p-4">
                    <img
                      src={a.image}
                      alt={a.title}
                      className="h-24 w-28 shrink-0 border border-zinc-800 object-cover"
                    />
                    <div>
                      <span className="font-mono-tech text-[11px] font-semibold text-red-400">
                        {a.year}
                      </span>
                      <h3 className="font-display mt-1 text-base font-bold text-white">
                        {a.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{a.detail}</p>
                    </div>
                  </SpotlightCard>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <LightboxModal item={activeAch} onClose={() => setActiveAch(null)} />
      <Footer />
    </div>
  );
}

export function FootballPortalAbout({ cfg }: { cfg: AcademyConfig }) {
  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100">
      <Navbar division={cfg.division} />
      <section className="py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <Reveal>
            <VizzHeading
              eyebrow={cfg.eyebrow}
              lightText="ABOUT THE"
              boldText="ACADEMY"
              subtitle={cfg.location}
              size="xl"
            />
          </Reveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-7 border border-zinc-800 bg-[#101014] p-7 sm:p-10 space-y-5 text-sm sm:text-base leading-relaxed text-zinc-300">
              <p>{cfg.aboutLead}</p>
              <p>
                Our mission is to bring players in Kottayam to a{" "}
                <strong className="text-white">professional level and into professional clubs</strong>{" "}
                through foundational facilities, structured grass &amp; synthetic turf training at{" "}
                <strong className="text-white">{COMPANY_INFO.academyAddress}</strong>, and tactical
                video review.
              </p>
              <blockquote className="border-l-2 border-red-600 pl-5 font-serif-editorial text-xl italic text-zinc-100">
                &ldquo;{COMPANY_INFO.footballVision}&rdquo;
              </blockquote>
            </Reveal>

            <Reveal delay={100} className="clip-bevel lg:col-span-5 border border-zinc-800 bg-[#111116] p-6 space-y-5">
              <img
                src={cfg.heroImage}
                alt="Training"
                className="h-60 w-full border border-zinc-800 object-cover"
              />
              <div className="text-sm text-zinc-300 space-y-3">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                  <span>{cfg.location}</span>
                </p>
                <p className="flex items-center gap-2.5 font-mono-tech text-xs">
                  <Phone className="h-4 w-4 shrink-0 text-red-500" />
                  <span>{COMPANY_INFO.phoneAcademy}</span>
                </p>
              </div>
              <Link
                href={`${cfg.basePath}/contact`}
                className="clip-bevel-sm inline-flex w-full items-center justify-center gap-2 bg-red-600 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-red-500"
              >
                Register For Trials
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export function FootballPortalSeasons({ cfg }: { cfg: AcademyConfig }) {
  const { seasons } = useVenturesStore();
  const [seasonFilter, setSeasonFilter] = useState("All");
  const allDivSeasons = seasons.filter((s) => s.division === cfg.division);
  const seasonYears = ["All", ...Array.from(new Set(allDivSeasons.map((s) => s.season)))];
  const list =
    seasonFilter === "All"
      ? allDivSeasons
      : allDivSeasons.filter((s) => s.season === seasonFilter);

  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100">
      <Navbar division={cfg.division} />
      <section className="py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <VizzHeading
              eyebrow="COMPETITIVE RECORD"
              lightText="SEASONS &"
              boldText="STANDINGS"
              subtitle="OFFICIAL SQUAD CAMPAIGNS &amp; LEAGUE PERFORMANCE"
            />
            <div className="flex flex-wrap gap-2">
              {seasonYears.map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setSeasonFilter(yr)}
                  className={`font-mono-tech px-4 py-2 text-[11px] uppercase tracking-[0.16em] transition ${
                    seasonFilter === yr
                      ? "bg-red-600 text-white"
                      : "border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white"
                  }`}
                >
                  {yr}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 overflow-x-auto border border-zinc-800 bg-[#101014]">
            <table className="w-full text-left text-sm">
              <thead className="font-mono-tech border-b border-zinc-800 bg-[#08080b] text-[10px] uppercase tracking-[0.22em] text-zinc-400">
                <tr>
                  <th className="px-5 py-4">Season</th>
                  <th className="px-5 py-4">Squad</th>
                  <th className="px-5 py-4">Competition</th>
                  <th className="px-5 py-4 text-center">P</th>
                  <th className="px-5 py-4 text-center">W</th>
                  <th className="px-5 py-4 text-center">D</th>
                  <th className="px-5 py-4 text-center">L</th>
                  <th className="px-5 py-4 text-center">GF</th>
                  <th className="px-5 py-4">Finish</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/80">
                {list.map((s) => (
                  <tr key={s.id} className="transition hover:bg-zinc-900/70">
                    <td className="font-mono-tech px-5 py-4 text-xs font-semibold text-red-400">
                      {s.season}
                    </td>
                    <td className="font-display px-5 py-4 font-bold text-white">{s.squad}</td>
                    <td className="px-5 py-4 text-zinc-300">
                      <div>{s.league}</div>
                      {s.highlight && (
                        <div className="mt-0.5 text-xs text-zinc-500">{s.highlight}</div>
                      )}
                    </td>
                    <td className="px-5 py-4 text-center tabular-nums text-zinc-300">{s.played}</td>
                    <td className="px-5 py-4 text-center tabular-nums font-semibold text-white">
                      {s.won}
                    </td>
                    <td className="px-5 py-4 text-center tabular-nums text-zinc-400">{s.drawn}</td>
                    <td className="px-5 py-4 text-center tabular-nums text-zinc-400">{s.lost}</td>
                    <td className="px-5 py-4 text-center tabular-nums text-zinc-300">
                      {s.goalsFor}
                    </td>
                    <td className="px-5 py-4">
                      <span className="font-mono-tech inline-block border border-red-500/35 bg-red-600/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-red-300">
                        {s.position}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export function FootballPortalAchievements({ cfg }: { cfg: AcademyConfig }) {
  const { achievements } = useVenturesStore();
  const list = achievements.filter((a) => a.division === cfg.division);
  const [selected, setSelected] = useState<LightboxData | null>(null);

  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100">
      <Navbar division={cfg.division} />
      <section className="py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <Reveal>
            <DiamondDivider label="HONORS &amp; SILVERWARE" />
            <div className="mt-10">
              <VizzHeading
                eyebrow="TROPHY CABINET"
                lightText="ACADEMY"
                boldText="ACHIEVEMENTS"
                subtitle="TITLES, CUP RUNS &amp; STATE SELECTIONS"
              />
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {list.map((a, idx) => (
              <Reveal key={a.id} delay={idx * 80}>
                <button
                  type="button"
                  onClick={() =>
                    setSelected({
                      title: a.title,
                      subtitle: a.competition,
                      badge: a.year,
                      image: a.image,
                      description: a.detail,
                      location: "Kottayam, Kerala",
                    })
                  }
                  className="group w-full text-left"
                >
                  <SpotlightCard className="clip-bevel overflow-hidden">
                    <div className="relative h-64 bg-zinc-950 overflow-hidden">
                      <img
                        src={a.image}
                        alt={a.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#101014] via-transparent to-black/30" />
                      <div className="clip-bevel-sm font-mono-tech absolute left-4 top-4 inline-flex items-center gap-1.5 bg-red-600 px-3.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
                        <Trophy className="h-3 w-3" />
                        {a.year}
                      </div>
                    </div>
                    <div className="p-7">
                      <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.22em] text-red-400">
                        {a.competition}
                      </p>
                      <h3 className="font-display mt-2 text-xl font-bold text-white">{a.title}</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{a.detail}</p>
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

export function FootballPortalContact({ cfg }: { cfg: AcademyConfig }) {
  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100">
      <Navbar division={cfg.division} />
      <section className="py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <Reveal>
            <VizzHeading
              eyebrow="TRIALS, SCHOLARSHIPS &amp; ADMISSIONS"
              lightText="CONTACT"
              boldText={cfg.brandBold}
              subtitle={cfg.location}
            />
          </Reveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 border border-zinc-800 bg-[#101014] p-7 sm:p-10">
              <EnquiryForm
                source={cfg.division}
                defaultDivision={`${cfg.brandLight} ${cfg.brandBold}`}
                submitLabel="Request Trial Slot"
                successTitle="Trial Registration Logged"
                successMessage="Our coaching staff at Kalathipady, Kottayam has received your details and will contact you with the next trial schedule."
                messagePlaceholder="Previous club / school experience, and let us know if you'd like to be considered for fee reduction or scholarship support..."
                messageRequired={false}
                fields={[
                  {
                    name: "playerName",
                    label: "Player Full Name",
                    placeholder: "e.g. Karthik Menon",
                    required: true,
                  },
                  {
                    name: "ageGroup",
                    label: "Age Group",
                    type: "select",
                    options: ["U10 – U13 Foundation", "U15 Youth", "U17 Academy", "U19 / Senior"],
                  },
                  {
                    name: "phone",
                    label: "Phone / WhatsApp",
                    type: "tel",
                    placeholder: "+91 ...",
                    required: true,
                  },
                  {
                    name: "position",
                    label: "Preferred Position",
                    placeholder: "e.g. Midfielder, Striker, GK",
                  },
                  {
                    name: "feeSupport",
                    label: "Scholarship / Fee Support",
                    type: "select",
                    options: ["Standard Trial", "Request Fee Reduction / Scholarship Assessment"],
                  },
                ]}
              />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="border border-zinc-800 bg-[#101014] p-7 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-red-500 shrink-0 mt-1" />
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      Ground
                    </p>
                    <p className="mt-1 text-zinc-200">{COMPANY_INFO.academyAddress}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="h-4 w-4 text-red-500 shrink-0 mt-1" />
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      Training Sessions
                    </p>
                    <p className="mt-1 text-zinc-200">
                      Mon – Sat · 6:00 AM – 8:30 AM &amp; 4:00 PM – 6:30 PM
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-4 w-4 text-red-500 shrink-0 mt-1" />
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      Academy Desk
                    </p>
                    <p className="mt-1 font-mono-tech text-xs text-zinc-200">
                      {COMPANY_INFO.phoneAcademy}
                    </p>
                  </div>
                </div>
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="clip-bevel-sm inline-flex w-full items-center justify-center gap-2 bg-red-600 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-red-500"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Academy
                </a>
              </div>

              <div className="border-l-2 border-red-600 bg-[#101014] p-6">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-red-400">
                  Inclusive Promise
                </p>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  Every athlete is welcomed regardless of financial background. Fee reductions and
                  sponsorships are reviewed confidentially with parents and players.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
