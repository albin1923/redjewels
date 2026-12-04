import React from "react";
import { FootballPortalSeasons } from "@/components/FootballPortal";
import { MENS_ACADEMY_CONFIG } from "@/lib/academyConfigs";

export default function MensSeasonsPage() {
  return <FootballPortalSeasons cfg={MENS_ACADEMY_CONFIG} />;
}
