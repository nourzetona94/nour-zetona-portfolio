import { connection, NextResponse } from "next/server";
import { z } from "zod";
import { FieldValue, getFirestoreDb } from "@/lib/firebase-admin";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const guestbookSubmissionSchema = z.object({
  name: z.string().trim().min(2).max(80),
  role: z.string().trim().min(2).max(80),
  message: z.string().trim().min(3).max(400),
  website: z.string().max(200).optional().default(""),
});

interface FirestoreGuestbookDoc {
  name?: string;
  role?: string;
  message?: string;
  createdAt?: {
    toDate?: () => Date;
  };
}

export async function GET() {
  await connection();

  const db = getFirestoreDb();
  if (!db) {
    return NextResponse.json({ entries: [], mode: "demo" as const });
  }

  try {
    const snapshot = await db
      .collection("guestbook")
      .where("approved", "==", true)
      .orderBy("createdAt", "desc")
      .limit(20)
      .get();

    const entries = snapshot.docs.map((doc) => {
      const data = doc.data() as FirestoreGuestbookDoc;
      const createdAtDate =
        typeof data.createdAt?.toDate === "function"
          ? data.createdAt.toDate()
          : new Date(0);

      return {
        id: doc.id,
        name: typeof data.name === "string" ? data.name : "",
        role: typeof data.role === "string" ? data.role : "",
        message: typeof data.message === "string" ? data.message : "",
        createdAt: createdAtDate.toISOString(),
      };
    });

    return NextResponse.json({ entries, mode: "live" as const });
  } catch {
    return NextResponse.json({ entries: [], mode: "demo" as const });
  }
}

export async function POST(request: Request) {
  const clientIp = getClientIp(request);
  const rateLimit = checkRateLimit(`guestbook:${clientIp}`, {
    limit: 5,
    windowMs: 600_000,
  });

  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: "Rate limit exceeded" },
      {
        status: 429,
        headers: { "Retry-After": String(rateLimit.retryAfterSeconds) },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = guestbookSubmissionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  if (parsed.data.website.trim().length > 0) {
    return NextResponse.json({ ok: true, moderated: true }, { status: 200 });
  }

  const db = getFirestoreDb();
  if (!db) {
    return NextResponse.json(
      { ok: true, moderated: true, mode: "demo" as const },
      { status: 201 }
    );
  }

  try {
    await db.collection("guestbook").add({
      name: parsed.data.name,
      role: parsed.data.role,
      message: parsed.data.message,
      approved: false,
      createdAt: FieldValue.serverTimestamp(),
    });

    return NextResponse.json(
      { ok: true, moderated: true, mode: "live" as const },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to save guestbook note" },
      { status: 500 }
    );
  }
}
