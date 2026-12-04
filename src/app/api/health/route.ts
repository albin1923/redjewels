import { NextResponse } from "next/server";
import { readStore } from "@/lib/serverDb";

export const dynamic = "force-dynamic";

export async function GET() {
  const store = await readStore();
  return NextResponse.json({
    ok: true,
    updatedAt: store.updatedAt,
    counts: {
      gallery: store.gallery.length,
      achievements: store.achievements.length,
      projects: store.projects.length,
      seasons: store.seasons.length,
      enquiries: store.enquiries.length,
    },
  });
}
