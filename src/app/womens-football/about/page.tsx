import React from "react";
import { FootballPortalAbout } from "@/components/FootballPortal";
import { WOMENS_ACADEMY_CONFIG } from "@/lib/academyConfigs";

export default function WomensAboutPage() {
  return <FootballPortalAbout cfg={WOMENS_ACADEMY_CONFIG} />;
}
