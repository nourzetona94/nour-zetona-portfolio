import { connection, NextResponse } from "next/server";
import { FieldValue, getFirestoreDb } from "@/lib/firebase-admin";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

let demoViewsCount = 0;

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, max-age=0",
} as const;

interface SiteStatsDoc {
  views?: number;
}

export async function GET() {
  await connection();

  const db = getFirestoreDb();
  if (!db) {
    return NextResponse.json(
      { views: demoViewsCount, mode: "demo" as const },
      { headers: NO_STORE_HEADERS }
    );
  }

  try {
    const snapshot = await db.doc("stats/site").get();
    const data = snapshot.data() as SiteStatsDoc | undefined;
    const views = typeof data?.views === "number" ? data.views : 0;
    return NextResponse.json(
      { views, mode: "live" as const },
      { headers: NO_STORE_HEADERS }
    );
  } catch (error) {
    console.error("Failed to fetch site views:", error);
    return NextResponse.json(
      { views: demoViewsCount, mode: "demo" as const },
      { headers: NO_STORE_HEADERS }
    );
  }
}

export async function POST(request: Request) {
  const clientIp = getClientIp(request);
  const rateLimit = checkRateLimit(`views:${clientIp}`, {
    limit: 30,
    windowMs: 60_000,
  });

  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: "Too many requests" },
      {
        status: 429,
        headers: {
          ...NO_STORE_HEADERS,
          "Retry-After": String(rateLimit.retryAfterSeconds),
        },
      }
    );
  }

  const db = getFirestoreDb();
  if (!db) {
    demoViewsCount += 1;
    return NextResponse.json(
      { views: demoViewsCount, mode: "demo" as const },
      { headers: NO_STORE_HEADERS }
    );
  }

  try {
    const docRef = db.doc("stats/site");
    await docRef.set(
      {
        views: FieldValue.increment(1),
        updatedAt: FieldValue.serverTimestamp(),
      },
      { merge: true }
    );

    const updated = await docRef.get();
    const data = updated.data() as SiteStatsDoc | undefined;
    const views = typeof data?.views === "number" ? data.views : 1;

    return NextResponse.json(
      { views, mode: "live" as const },
      { headers: NO_STORE_HEADERS }
    );
  } catch (error) {
    console.error("Failed to increment site views:", error);
    demoViewsCount += 1;
    return NextResponse.json(
      { views: demoViewsCount, mode: "demo" as const },
      { headers: NO_STORE_HEADERS }
    );
  }
}
