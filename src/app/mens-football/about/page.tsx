import React from "react";
import { FootballPortalAbout } from "@/components/FootballPortal";
import { MENS_ACADEMY_CONFIG } from "@/lib/academyConfigs";

export default function MensAboutPage() {
  return <FootballPortalAbout cfg={MENS_ACADEMY_CONFIG} />;
}
