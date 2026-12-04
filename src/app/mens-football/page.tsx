import React from "react";
import { FootballPortalHome } from "@/components/FootballPortal";
import { MENS_ACADEMY_CONFIG } from "@/lib/academyConfigs";

export const metadata = {
  title: "Men's Football Academy | Red Jewels Ventures",
  description: "Red Jewels Men's Football Academy (U10–U19 Residential & Grassroots) in Kottayam, Kerala.",
};

export default function MensHomePage() {
  return <FootballPortalHome cfg={MENS_ACADEMY_CONFIG} />;
}
