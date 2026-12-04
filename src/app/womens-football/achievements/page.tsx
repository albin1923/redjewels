import React from "react";
import { FootballPortalAchievements } from "@/components/FootballPortal";
import { WOMENS_ACADEMY_CONFIG } from "@/lib/academyConfigs";

export default function WomensAchievementsPage() {
  return <FootballPortalAchievements cfg={WOMENS_ACADEMY_CONFIG} />;
}
