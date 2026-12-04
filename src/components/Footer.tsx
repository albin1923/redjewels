import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { COMPANY_INFO, SUBDIVISIONS } from "@/lib/data";
import { CrestMedallion } from "./Motion";

export function Footer() {
  return (
    <footer className="relative border-t border-zinc-800 bg-[#050507] text-zinc-400">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20">
        {/* Editorial Statement Band */}
        <div className="grid gap-8 border-b border-zinc-800/80 pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.34em] text-red-500">
              {COMPANY_INFO.name}
            </p>
            <h2 className="font-display mt-3 text-3xl uppercase leading-[0.98] tracking-tight text-white sm:text-5xl lg:text-6xl">
              <span className="text-zinc-400">WE SHAPE </span>
              <span className="font-serif-editorial font-normal italic lowercase text-red-400">
                the
              </span>{" "}
              <span>FUTURE</span>
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="clip-bevel-sm inline-flex items-center gap-2 bg-red-600 px-6 py-3.5 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-red-500"
            >
              WhatsApp Desk
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-zinc-700 bg-zinc-900/70 px-6 py-3.5 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-zinc-200 transition hover:border-zinc-400 hover:text-white"
            >
              Send Enquiry
            </Link>
          </div>
        </div>

        {/* Architectural Columns */}
        <div className="grid gap-10 py-14 md:grid-cols-12">
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3.5">
              <CrestMedallion
                src="/images/red-jewels-ventures-logo.jpg"
                alt="Red Jewels Ventures"
                size="md"
              />
              <div>
                <p className="font-display text-sm font-bold uppercase tracking-wide text-white">
                  Manganam, Kottayam
                </p>
                <p className="mt-0.5 font-mono-tech text-[10px] uppercase tracking-[0.24em] text-zinc-500">
                  ESTD {COMPANY_INFO.established} · KERALA
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-zinc-500 max-w-sm">
              {COMPANY_INFO.hqAddress}. Parent company uniting Men&apos;s &amp; Women&apos;s
              Football Academies and Builders &amp; Civil Constructions.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
              Subdomain Portals
            </p>
            <div className="divide-y divide-zinc-800/70 border-y border-zinc-800/70">
              {SUBDIVISIONS.map((s) => (
                <Link
                  key={s.key}
                  href={s.path}
                  className="group flex items-center justify-between py-2.5 text-xs text-zinc-300 transition hover:text-white"
                >
                  <span>
                    <span className="font-mono-tech mr-3 text-[10px] text-red-500">{s.index}</span>
                    {s.name}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-600 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-red-500" />
                </Link>
              ))}
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
              Ventures
            </p>
            <ul className="space-y-2 text-xs">
              {[
                { label: "Our Story", href: "/about" },
                { label: "Unified Archive", href: "/gallery" },
                { label: "Contact", href: "/contact" },
                { label: "Client Admin", href: "/admin" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-zinc-400 transition hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
              Connect
            </p>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href={`tel:${COMPANY_INFO.phoneVentures.replace(/\s+/g, "")}`}
                  className="font-mono-tech text-[11px] text-zinc-400 transition hover:text-white"
                >
                  {COMPANY_INFO.phoneVentures}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${COMPANY_INFO.phoneAcademy.replace(/\s+/g, "")}`}
                  className="font-mono-tech text-[11px] text-zinc-400 transition hover:text-white"
                >
                  {COMPANY_INFO.phoneAcademy}
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="text-zinc-400 transition hover:text-white"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.socials.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="text-zinc-400 transition hover:text-white"
                >
                  YouTube
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-zinc-900 pt-6 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-zinc-600 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.name}</p>
          <p>
            Engineered by <span className="text-zinc-400">{COMPANY_INFO.developerCredit}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
