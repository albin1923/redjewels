import React from "react";
import { FootballPortalAchievements } from "@/components/FootballPortal";
import { MENS_ACADEMY_CONFIG } from "@/lib/academyConfigs";

export default function MensAchievementsPage() {
  return <FootballPortalAchievements cfg={MENS_ACADEMY_CONFIG} />;
}
