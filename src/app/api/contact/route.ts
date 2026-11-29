import { NextResponse } from "next/server";
import { z } from "zod";
import { SITE_CONFIG } from "@/content/site";
import { FieldValue, getFirestoreDb } from "@/lib/firebase-admin";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const contactSubmissionSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  message: z.string().trim().min(5).max(2000),
  website: z.string().max(200).optional().default(""),
});

async function sendResendNotification({
  name,
  email,
  message,
}: {
  name: string;
  email: string;
  message: string;
}): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: [SITE_CONFIG.email],
        reply_to: email,
        subject: `New Portfolio Inquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      }),
    });

    if (!response.ok) {
      console.error(
        "Resend notification failed:",
        response.status,
        await response.text()
      );
    }
  } catch (error) {
    console.error("Resend notification error:", error);
  }
}

export async function POST(request: Request) {
  const clientIp = getClientIp(request);
  const rateLimit = checkRateLimit(`contact:${clientIp}`, {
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

  const parsed = contactSubmissionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  if (parsed.data.website.trim().length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const db = getFirestoreDb();
  if (!db) {
    return NextResponse.json(
      { ok: true, mode: "demo" as const },
      { status: 201 }
    );
  }

  try {
    await db.collection("contacts").add({
      name: parsed.data.name,
      email: parsed.data.email,
      message: parsed.data.message,
      createdAt: FieldValue.serverTimestamp(),
    });

    await sendResendNotification(parsed.data);

    return NextResponse.json(
      { ok: true, mode: "live" as const },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to send contact message" },
      { status: 500 }
    );
  }
}
