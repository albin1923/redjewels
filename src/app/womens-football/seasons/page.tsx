import React from "react";
import { FootballPortalSeasons } from "@/components/FootballPortal";
import { WOMENS_ACADEMY_CONFIG } from "@/lib/academyConfigs";

export default function WomensSeasonsPage() {
  return <FootballPortalSeasons cfg={WOMENS_ACADEMY_CONFIG} />;
}
