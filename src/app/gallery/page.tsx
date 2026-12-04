"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VizzHeading } from "@/components/VizzHeading";
import { LightboxData, LightboxModal, Reveal, SpotlightCard } from "@/components/Motion";
import { useVenturesStore } from "@/lib/store";
import { MapPin, Calendar, Search, Maximize2 } from "lucide-react";

type FilterType = "all" | "mens" | "womens" | "constructions";

export default function VenturesGalleryPage() {
  const { gallery } = useVenturesStore();
  const [filter, setFilter] = useState<FilterType>("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<LightboxData | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return gallery.filter((item) => {
      const matchDiv = filter === "all" || item.division === filter;
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchDiv && matchSearch;
    });
  }, [gallery, filter, query]);

  const divisionLabel = (div: FilterType) =>
    div === "mens"
      ? "Men's Academy"
      : div === "womens"
      ? "Women's RFA"
      : div === "constructions"
      ? "Builders"
      : "All";

  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100">
      <Navbar division="ventures" />

      <section className="py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <VizzHeading
              eyebrow="UNIFIED ARCHIVE"
              lightText="VENTURES"
              boldText="GALLERY"
              italicAccent="visuals"
              subtitle="MATCHDAYS, SILVERWARE &amp; ARCHITECTURAL BUILDS ACROSS OUR PORTALS"
            />
            <Link
              href="/admin"
              className="font-mono-tech self-start border border-zinc-700 bg-zinc-900 px-5 py-3 text-[11px] uppercase tracking-[0.18em] text-zinc-200 transition hover:border-red-500 hover:text-white"
            >
              + Manage in Admin
            </Link>
          </div>

          {/* Filter & Search Bar */}
          <div className="mt-10 flex flex-col justify-between gap-4 border-y border-zinc-800 py-5 md:flex-row md:items-center">
            <div className="flex flex-wrap gap-2">
              {[
                { id: "all", label: "All Portals" },
                { id: "mens", label: "Men's Football" },
                { id: "womens", label: "Women's RFA" },
                { id: "constructions", label: "Builders & Turf" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id as FilterType)}
                  className={`font-mono-tech px-4 py-2 text-[11px] uppercase tracking-[0.16em] transition ${
                    filter === tab.id
                      ? "bg-red-600 text-white"
                      : "border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search archive..."
                className="w-full border border-zinc-800 bg-[#0b0b0f] py-2.5 pl-10 pr-4 text-xs text-white placeholder:text-zinc-500 focus:border-red-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Editorial Grid */}
          {filtered.length === 0 ? (
            <div className="mt-12 border border-zinc-800 bg-[#101014] py-16 text-center">
              <p className="text-sm text-zinc-400">No gallery entries match your filter.</p>
            </div>
          ) : (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item, idx) => (
                <Reveal key={item.id} delay={(idx % 6) * 50}>
                  <article
                    onClick={() =>
                      setSelected({
                        title: item.title,
                        subtitle: item.category,
                        badge: divisionLabel(item.division),
                        image: item.image,
                        description: item.description,
                        location: item.location,
                        date: item.date,
                      })
                    }
                    className="group cursor-pointer"
                  >
                    <SpotlightCard className="overflow-hidden">
                      <div className="relative h-64 overflow-hidden bg-zinc-950">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#101014] via-transparent to-black/30" />
                        <span className="font-mono-tech absolute left-3.5 top-3.5 border border-red-500/40 bg-black/75 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-red-300 backdrop-blur-md">
                          {divisionLabel(item.division)}
                        </span>
                        <span className="absolute right-3.5 top-3.5 bg-black/65 p-2 text-zinc-300 opacity-0 backdrop-blur-md transition group-hover:opacity-100">
                          <Maximize2 className="h-3.5 w-3.5" />
                        </span>
                      </div>
                      <div className="p-6">
                        <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.2em] text-red-400">
                          {item.category}
                        </p>
                        <h3 className="font-display mt-1.5 text-base font-bold text-white">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-zinc-400 line-clamp-2">
                          {item.description}
                        </p>
                        <div className="font-mono-tech mt-4 flex items-center justify-between border-t border-zinc-800 pt-3.5 text-[10px] text-zinc-500">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3 w-3 text-red-500" />
                            {item.location}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="h-3 w-3 text-red-500" />
                            {item.date}
                          </span>
                        </div>
                      </div>
                    </SpotlightCard>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <LightboxModal item={selected} onClose={() => setSelected(null)} />
      <Footer />
    </div>
  );
}
