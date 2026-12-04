import React from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VizzHeading } from "@/components/VizzHeading";
import { Reveal } from "@/components/Motion";
import { COMPANY_INFO } from "@/lib/data";

export default function ConstructionsAboutPage() {
  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100">
      <Navbar division="constructions" />
      <section className="py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <Reveal>
            <VizzHeading
              eyebrow="ENGINEERING DIVISION"
              lightText="ABOUT"
              boldText="BUILDERS"
              italicAccent="kottayam"
              subtitle="MANGANAM, KOTTAYAM · CENTRAL KERALA"
              size="xl"
            />
          </Reveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-7 border border-zinc-800 bg-[#101014] p-7 sm:p-10 space-y-5 text-sm sm:text-base leading-relaxed text-zinc-300">
              <p>
                <strong className="text-white">Red Jewels Constructions &amp; Builders</strong> is
                the civil engineering and infrastructure arm of{" "}
                <strong className="text-white">{COMPANY_INFO.name}</strong>, headquartered at{" "}
                {COMPANY_INFO.hqAddress}.
              </p>
              <p>
                Born from family-led civil contracting work and formally registered with the
                government, the division carries the recognised{" "}
                <strong className="text-white">Red Jewels</strong> name so homeowners and
                institutions across Kottayam can access dependable engineering effortlessly.
              </p>
              <blockquote className="border-l-2 border-red-600 pl-5 font-serif-editorial text-xl italic text-zinc-100">
                &ldquo;{COMPANY_INFO.buildersVision}&rdquo;
              </blockquote>
              <ul className="grid gap-3 pt-2 sm:grid-cols-2 text-xs text-zinc-300">
                {[
                  "Transparent BOQ & budget-aligned estimates",
                  "M25/M30 concrete & certified reinforcement",
                  "FIFA-grade turf sub-base & drainage",
                  "On-schedule residential & commercial handover",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2 border border-zinc-800 bg-[#0b0b0f] px-3.5 py-2.5"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-red-500" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={100} className="clip-bevel lg:col-span-5 border border-zinc-800 bg-[#111116] p-6 space-y-5">
              <img
                src="/images/photos/constructions-concrete.jpg"
                alt="Concrete Engineering"
                className="h-60 w-full border border-zinc-800 object-cover"
              />
              <p className="text-sm leading-relaxed text-zinc-400">
                Direct site supervision on reinforcement steel, concrete mixes, residential
                finishing, and turf drainage gradients across Central Travancore.
              </p>
              <Link
                href="/constructions/contact"
                className="clip-bevel-sm inline-flex w-full items-center justify-center gap-2 bg-red-600 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-red-500"
              >
                Request Budget Consultation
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
