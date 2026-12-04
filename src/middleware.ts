import { NextRequest, NextResponse } from "next/server";

export const config = {
  matcher: ["/((?!_next|images|api|favicon.ico|sitemap.xml|robots.txt).*)"],
};

export function middleware(req: NextRequest) {
  const host = req.headers.get("host") || "";
  const pathname = req.nextUrl.pathname;

  // Determine subdomain (works for mens.redjewelsventures.com, mens.localhost:3000, etc.)
  const subdomain = host.split(".")[0]?.toLowerCase();

  let targetPrefix: string | null = null;
  if (subdomain === "mens") {
    targetPrefix = "/mens-football";
  } else if (subdomain === "womens") {
    targetPrefix = "/womens-football";
  } else if (subdomain === "constructions") {
    targetPrefix = "/constructions";
  }

  if (targetPrefix && !pathname.startsWith(targetPrefix)) {
    const url = req.nextUrl.clone();
    url.pathname = pathname === "/" ? targetPrefix : `${targetPrefix}${pathname}`;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}
