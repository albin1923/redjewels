import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  cleanText,
  mutateStore,
  readStore,
  resetStore,
  verifyAdminToken,
} from "@/lib/serverDb";
import {
  AchievementItem,
  ConstructionProject,
  GalleryItem,
  SeasonRecord,
} from "@/lib/data";

function isAuthorized(req: NextRequest): boolean {
  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminToken(token);
}

function unauthorized() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) return unauthorized();
  const store = await readStore();
  return NextResponse.json(store);
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) return unauthorized();

  try {
    const body = (await req.json()) as { type?: unknown; payload?: Record<string, unknown> };
    const type = cleanText(body.type, 32);

    if (type === "reset") {
      const snapshot = await resetStore();
      return NextResponse.json({ ok: true, snapshot });
    }

    const p = body.payload || {};

    if (type === "gallery") {
      const div = cleanText(p.division, 20);
      const division: GalleryItem["division"] =
        div === "womens" || div === "constructions" ? div : "mens";
      const title = cleanText(p.title, 140);
      if (!title) return NextResponse.json({ error: "Title is required." }, { status: 400 });

      const item: GalleryItem = {
        id: `gal-${Date.now()}`,
        division,
        title,
        category: cleanText(p.category, 60) || "General",
        date: cleanText(p.date, 20) || new Date().toISOString().slice(0, 10),
        location: cleanText(p.location, 100) || "Kottayam, Kerala",
        image: cleanText(p.image, 1_500_000) || "/images/photos/mens-match.jpg",
        description: cleanText(p.description, 600),
      };

      const { snapshot } = await mutateStore((draft) => {
        draft.gallery.unshift(item);
      });
      return NextResponse.json({ ok: true, item, snapshot }, { status: 201 });
    }

    if (type === "project") {
      const title = cleanText(p.title, 140);
      if (!title) return NextResponse.json({ error: "Project title is required." }, { status: 400 });

      const rawCat = cleanText(p.category, 40);
      const category: ConstructionProject["category"] =
        rawCat === "Residential" ||
        rawCat === "Sports Infrastructure" ||
        rawCat === "Structural Civil"
          ? rawCat
          : "Commercial";

      const rawStatus = cleanText(p.status, 20);
      const status: ConstructionProject["status"] =
        rawStatus === "Completed" || rawStatus === "Upcoming" ? rawStatus : "Ongoing";

      const year = cleanText(p.year, 10) || "2026";
      const location = cleanText(p.location, 100) || "Kottayam, Kerala";
      const image = cleanText(p.image, 1_500_000) || "/images/photos/constructions-commercial.jpg";
      const summary = cleanText(p.summary, 600);

      const project: ConstructionProject = {
        id: `cp-${Date.now()}`,
        title,
        category,
        location,
        status,
        area: cleanText(p.area, 40) || "10,000 sq.ft",
        year,
        image,
        summary,
      };

      const { snapshot } = await mutateStore((draft) => {
        draft.projects.unshift(project);
        draft.gallery.unshift({
          id: `gal-cp-${Date.now()}`,
          division: "constructions",
          title,
          category,
          date: `${year}-01-01`,
          location,
          image,
          description: summary,
        });
      });
      return NextResponse.json({ ok: true, item: project, snapshot }, { status: 201 });
    }

    if (type === "achievement") {
      const title = cleanText(p.title, 140);
      if (!title) return NextResponse.json({ error: "Title is required." }, { status: 400 });

      const div = cleanText(p.division, 20) === "womens" ? "womens" : "mens";
      const year = cleanText(p.year, 10) || "2026";
      const image = cleanText(p.image, 1_500_000) || "/images/photos/womens-match.jpg";
      const detail = cleanText(p.detail, 600);

      const ach: AchievementItem = {
        id: `ach-${Date.now()}`,
        division: div,
        year,
        title,
        competition: cleanText(p.competition, 120) || "KFA League",
        detail,
        image,
      };

      const { snapshot } = await mutateStore((draft) => {
        draft.achievements.unshift(ach);
        draft.gallery.unshift({
          id: `gal-ach-${Date.now()}`,
          division: div,
          title,
          category: "Achievement",
          date: `${year}-01-01`,
          location: "Kottayam, Kerala",
          image,
          description: detail,
        });
      });
      return NextResponse.json({ ok: true, item: ach, snapshot }, { status: 201 });
    }

    if (type === "season") {
      const squad = cleanText(p.squad, 100);
      const league = cleanText(p.league, 120);
      if (!squad || !league) {
        return NextResponse.json({ error: "Squad and league are required." }, { status: 400 });
      }
      const div = cleanText(p.division, 20) === "womens" ? "womens" : "mens";
      const season: SeasonRecord = {
        id: `sea-${Date.now()}`,
        division: div,
        season: cleanText(p.season, 20) || "2025–26",
        squad,
        league,
        played: Math.max(0, Number(p.played) || 0),
        won: Math.max(0, Number(p.won) || 0),
        drawn: Math.max(0, Number(p.drawn) || 0),
        lost: Math.max(0, Number(p.lost) || 0),
        goalsFor: Math.max(0, Number(p.goalsFor) || 0),
        position: cleanText(p.position, 60) || "Participating",
        highlight: cleanText(p.highlight, 300),
      };

      const { snapshot } = await mutateStore((draft) => {
        draft.seasons.unshift(season);
      });
      return NextResponse.json({ ok: true, item: season, snapshot }, { status: 201 });
    }

    return NextResponse.json({ error: "Unsupported item type." }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  if (!isAuthorized(req)) return unauthorized();

  try {
    const body = (await req.json()) as { id?: unknown; status?: unknown };
    const id = cleanText(body.id, 80);
    const rawStatus = cleanText(body.status, 20);
    const status =
      rawStatus === "Contacted" || rawStatus === "Resolved" ? rawStatus : "New";

    const { snapshot } = await mutateStore((draft) => {
      const target = draft.enquiries.find((e) => e.id === id);
      if (target) target.status = status;
    });

    return NextResponse.json({ ok: true, snapshot });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  if (!isAuthorized(req)) return unauthorized();

  const { searchParams } = new URL(req.url);
  const type = cleanText(searchParams.get("type"), 32);
  const id = cleanText(searchParams.get("id"), 80);

  if (!type || !id) {
    return NextResponse.json({ error: "Missing type or id." }, { status: 400 });
  }

  const { snapshot } = await mutateStore((draft) => {
    if (type === "gallery") draft.gallery = draft.gallery.filter((x) => x.id !== id);
    else if (type === "project") draft.projects = draft.projects.filter((x) => x.id !== id);
    else if (type === "achievement")
      draft.achievements = draft.achievements.filter((x) => x.id !== id);
    else if (type === "season") draft.seasons = draft.seasons.filter((x) => x.id !== id);
    else if (type === "enquiry") draft.enquiries = draft.enquiries.filter((x) => x.id !== id);
  });

  return NextResponse.json({ ok: true, snapshot });
}
