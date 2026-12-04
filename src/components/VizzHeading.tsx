import React from "react";

interface VizzHeadingProps {
  eyebrow?: string;
  lightText: string;
  boldText: string;
  italicAccent?: string;
  subtitle?: string;
  align?: "left" | "center";
  size?: "md" | "lg" | "xl";
}

export function VizzHeading({
  eyebrow,
  lightText,
  boldText,
  italicAccent,
  subtitle,
  align = "left",
  size = "lg",
}: VizzHeadingProps) {
  const sizeClass =
    size === "xl"
      ? "text-4xl sm:text-6xl lg:text-7xl"
      : size === "lg"
      ? "text-3xl sm:text-5xl"
      : "text-2xl sm:text-3xl";

  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      {eyebrow && (
        <div
          className={`mb-4 flex items-center gap-3 ${
            align === "center" ? "justify-center" : ""
          }`}
        >
          <span className="inline-block h-1.5 w-1.5 rotate-45 bg-red-500" />
          <p className="font-mono-tech text-[10px] font-medium uppercase tracking-[0.32em] text-zinc-400">
            {eyebrow}
          </p>
        </div>
      )}

      <h2 className={`font-display ${sizeClass} uppercase leading-[0.98] tracking-tight text-white`}>
        <span className="font-semibold text-zinc-400">{lightText} </span>
        <span className="font-extrabold text-white">{boldText}</span>
        {italicAccent && (
          <span className="font-serif-editorial ml-2.5 text-[1.12em] font-normal italic lowercase tracking-normal text-red-400">
            {italicAccent}
          </span>
        )}
      </h2>

      <div
        className={`mt-5 flex items-center gap-1.5 ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <div className="h-[2px] w-12 bg-red-600" />
        <div className="h-[2px] w-4 bg-zinc-600" />
        <div className="h-[2px] w-1.5 bg-zinc-700" />
      </div>

      {subtitle && (
        <p
          className={`mt-4 text-xs sm:text-sm font-normal tracking-wide text-zinc-400 ${
            align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
