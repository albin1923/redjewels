import React from "react";
import { FootballPortalContact } from "@/components/FootballPortal";
import { MENS_ACADEMY_CONFIG } from "@/lib/academyConfigs";

export default function MensContactPage() {
  return <FootballPortalContact cfg={MENS_ACADEMY_CONFIG} />;
}
