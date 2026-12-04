import { NextResponse } from "next/server";
import { readStore } from "@/lib/serverDb";

export const dynamic = "force-dynamic";

export async function GET() {
  const store = await readStore();
  return NextResponse.json(
    {
      gallery: store.gallery,
      achievements: store.achievements,
      projects: store.projects,
      seasons: store.seasons,
      updatedAt: store.updatedAt,
    },
    {
      headers: {
        "Cache-Control": "public, max-age=5, stale-while-revalidate=30",
      },
    }
  );
}
