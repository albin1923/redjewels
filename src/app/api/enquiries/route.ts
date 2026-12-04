import { NextRequest, NextResponse } from "next/server";
import { cleanText, mutateStore } from "@/lib/serverDb";
import { EnquiryItem } from "@/lib/data";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Record<string, unknown>;
    const name = cleanText(body.name, 120);
    const email = cleanText(body.email, 160);
    const phone = cleanText(body.phone, 40);
    const division = cleanText(body.division, 80) || "Ventures General";
    const subject = cleanText(body.subject, 140);
    const message = cleanText(body.message, 2000);
    const rawSource = cleanText(body.source, 20);
    const source: EnquiryItem["source"] =
      rawSource === "mens" || rawSource === "womens" || rawSource === "constructions"
        ? rawSource
        : "ventures";

    if (!name || (!message && !phone && !email)) {
      return NextResponse.json(
        { error: "Please provide your name and enquiry details." },
        { status: 400 }
      );
    }

    const meta: Record<string, string> = {};
    if (body.meta && typeof body.meta === "object" && !Array.isArray(body.meta)) {
      for (const [k, v] of Object.entries(body.meta as Record<string, unknown>)) {
        const ck = cleanText(k, 40);
        const cv = cleanText(v, 200);
        if (ck && cv) meta[ck] = cv;
      }
    }

    const enquiry: EnquiryItem = {
      id: `enq-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      division,
      source,
      name,
      email: email || undefined,
      phone: phone || undefined,
      subject: subject || undefined,
      meta: Object.keys(meta).length ? meta : undefined,
      message: message || subject || "Direct callback requested",
      status: "New",
      createdAt: new Date().toISOString(),
    };

    await mutateStore((draft) => {
      draft.enquiries.unshift(enquiry);
      if (draft.enquiries.length > 250) {
        draft.enquiries = draft.enquiries.slice(0, 250);
      }
    });

    return NextResponse.json({ ok: true, enquiry }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
