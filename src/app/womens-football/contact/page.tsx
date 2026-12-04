import React from "react";
import { FootballPortalContact } from "@/components/FootballPortal";
import { WOMENS_ACADEMY_CONFIG } from "@/lib/academyConfigs";

export default function WomensContactPage() {
  return <FootballPortalContact cfg={WOMENS_ACADEMY_CONFIG} />;
}
