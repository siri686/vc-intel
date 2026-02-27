import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { url } = await req.json();

  try {
    const res = await fetch(url);
    const html = await res.text();

    const summary = html.slice(0, 300);

    return NextResponse.json({
      summary: "Auto-generated preview from website content.",
      keywords: ["AI", "Tech", "Startup", "Software"],
      source: url,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    return NextResponse.json({ error: "Failed to fetch site" });
  }
}