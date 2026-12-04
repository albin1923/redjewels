"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VizzHeading } from "@/components/VizzHeading";
import { LightboxData, LightboxModal, Reveal, SpotlightCard } from "@/components/Motion";
import { useVenturesStore } from "@/lib/store";
import { MapPin, Maximize2 } from "lucide-react";

export default function ConstructionsProjectsPage() {
  const { projects } = useVenturesStore();
  const [cat, setCat] = useState<string>("All");
  const [selected, setSelected] = useState<LightboxData | null>(null);

  const categories = [
    "All",
    "Sports Infrastructure",
    "Commercial",
    "Residential",
    "Structural Civil",
  ];
  const filtered = cat === "All" ? projects : projects.filter((p) => p.category === cat);

  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100">
      <Navbar division="constructions" />
      <section className="py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <VizzHeading
            eyebrow="BUILT &amp; IN PROGRESS"
            lightText="CONSTRUCTION"
            boldText="PROJECTS"
            subtitle="RESIDENTIAL, COMMERCIAL &amp; SPORTS INFRASTRUCTURE"
          />

          <div className="mt-10 flex flex-wrap gap-2 border-y border-zinc-800 py-5">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`font-mono-tech px-4 py-2 text-[11px] uppercase tracking-[0.16em] transition ${
                  cat === c
                    ? "bg-red-600 text-white"
                    : "border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {filtered.map((p, idx) => (
              <Reveal key={p.id} delay={idx * 60}>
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
                    <div className="relative h-64 bg-zinc-950 overflow-hidden">
                      <img
                        src={p.image}
                        alt={p.title}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#101014] via-transparent to-black/30" />
                      <span className="font-mono-tech absolute left-4 top-4 border border-red-500/40 bg-black/75 px-3 py-1 text-[10px] uppercase tracking-widest text-red-300 backdrop-blur-md">
                        {p.status} · {p.year}
                      </span>
                      <span className="absolute right-4 top-4 bg-black/65 p-2 text-zinc-300 opacity-0 backdrop-blur-md transition group-hover:opacity-100">
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <div className="p-7">
                      <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.2em] text-red-400">
                        {p.category} · {p.area}
                      </p>
                      <h3 className="font-display mt-2 text-lg font-bold text-white">{p.title}</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{p.summary}</p>
                      <p className="font-mono-tech mt-4 flex items-center gap-1.5 text-[11px] text-zinc-500">
                        <MapPin className="h-3.5 w-3.5 text-red-500" />
                        {p.location}
                      </p>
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
