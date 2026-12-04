"use client";

import React, { useEffect, useRef, useState } from "react";
import { X, MapPin, Calendar } from "lucide-react";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out will-change-transform ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Interactive cursor-tracking spotlight surface in obsidian, brushed steel grey, and ruby crimson.
 */
export function SpotlightCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState({ x: -300, y: -300, active: false });

  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        setPos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          active: true,
        });
      }}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`relative overflow-hidden border border-zinc-800/90 bg-[#101014] transition-colors duration-300 hover:border-zinc-600/80 ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${pos.x}px ${pos.y}px, rgba(220,38,38,0.14), rgba(212,212,216,0.04) 45%, transparent 75%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/**
 * Circular brushed-silver medallion frame for the Red Jewels crest images.
 */
export function CrestMedallion({
  src,
  alt,
  size = "md",
  isWomens = false,
}: {
  src: string;
  alt: string;
  size?: "sm" | "md" | "lg" | "xl";
  isWomens?: boolean;
}) {
  const dims =
    size === "xl"
      ? "h-56 w-56 sm:h-64 sm:w-64"
      : size === "lg"
      ? "h-36 w-36 sm:h-44 sm:w-44"
      : size === "md"
      ? "h-12 w-12"
      : "h-9 w-9";

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full bg-black ring-1 ring-zinc-500/40 shadow-[0_0_25px_rgba(220,38,38,0.18)] ${dims}`}
    >
      <img
        src={src}
        alt={alt}
        className={`h-full w-full ${
          isWomens
            ? "object-contain p-1 scale-100"
            : "object-cover object-center scale-[1.12]"
        }`}
      />
      <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/15" />
    </div>
  );
}

export function DiamondDivider({ label }: { label?: string }) {
  return (
    <div className="flex items-center gap-4">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-zinc-700 to-zinc-800" />
      <div className="flex items-center gap-2.5">
        <span className="inline-block h-2 w-2 rotate-45 border border-red-500 bg-red-600/40" />
        {label && (
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.28em] text-zinc-400">
            {label}
          </span>
        )}
        <span className="inline-block h-2 w-2 rotate-45 border border-zinc-500 bg-zinc-800" />
      </div>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-zinc-700 to-zinc-800" />
    </div>
  );
}

export function AnimatedStat({
  target,
  suffix = "",
  prefix = "",
}: {
  target: number;
  suffix?: string;
  prefix?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [val, setVal] = useState(target);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started.current) {
          started.current = true;
          const duration = 900;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(target * eased));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {val}
      {suffix}
    </span>
  );
}

export interface LightboxData {
  title: string;
  subtitle?: string;
  badge?: string;
  image: string;
  description?: string;
  location?: string;
  date?: string;
}

export function LightboxModal({
  item,
  onClose,
}: {
  item: LightboxData | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="clip-bevel relative w-full max-w-3xl overflow-hidden border border-zinc-700 bg-[#111115] shadow-2xl animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center border border-white/20 bg-black/70 text-zinc-200 backdrop-blur-md transition hover:border-red-500 hover:bg-red-600 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative h-72 w-full bg-zinc-950 sm:h-96">
          <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111115] via-transparent to-black/30" />
          {item.badge && (
            <span className="clip-bevel-sm absolute left-5 top-5 bg-red-600 px-3.5 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
              {item.badge}
            </span>
          )}
        </div>

        <div className="p-6 sm:p-8 space-y-3">
          {item.subtitle && (
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-red-400">
              {item.subtitle}
            </p>
          )}
          <h3 className="font-display text-xl font-bold text-white sm:text-2xl">{item.title}</h3>
          {item.description && (
            <p className="text-sm leading-relaxed text-zinc-300">{item.description}</p>
          )}
          {(item.location || item.date) && (
            <div className="flex flex-wrap items-center gap-6 border-t border-zinc-800 pt-4 font-mono-tech text-[11px] text-zinc-400">
              {item.location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-red-500" />
                  {item.location}
                </span>
              )}
              {item.date && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-red-500" />
                  {item.date}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
