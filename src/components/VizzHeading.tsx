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
      ? "text-5xl sm:text-7xl lg:text-8xl"
      : size === "lg"
      ? "text-4xl sm:text-6xl"
      : "text-3xl sm:text-4xl";

  return (
    <div className={`site-heading ${align === "center" ? "text-center" : "text-left"}`}>
      {eyebrow && (
        <div
          className={`mb-4 flex items-center gap-3 ${
            align === "center" ? "justify-center" : ""
          }`}
        >
          <p className="site-kicker">
            {eyebrow}
          </p>
        </div>
      )}

      <h2 className={`site-section-heading ${sizeClass}`}>
        <span>{lightText} </span>
        <span className="text-red-600">{boldText}</span>
        {italicAccent && (
          <span className="font-serif-editorial ml-2.5 font-normal italic lowercase tracking-normal text-zinc-500">
            {italicAccent}
          </span>
        )}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base ${
            align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
