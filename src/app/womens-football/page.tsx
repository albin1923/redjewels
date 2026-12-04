import React from "react";
import { FootballPortalHome } from "@/components/FootballPortal";
import { WOMENS_ACADEMY_CONFIG } from "@/lib/academyConfigs";

export const metadata = {
  title: "Women's Football Academy (RFA Kottayam) | Red Jewels Ventures",
  description: "Red Jewels Women's Football Academy (RFA Kottayam) — U17, U19 & Senior KWL Squads.",
};

export default function WomensHomePage() {
  return <FootballPortalHome cfg={WOMENS_ACADEMY_CONFIG} />;
}
