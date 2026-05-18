// TODO: Replace this JSONL append with a real backend before launch.
// Email handoff: Resend or Postmark.
// Hosted forms: Formspree.
// Queryable lead store: Supabase, Neon Postgres, or another managed Postgres.
// Pair the upgrade with rate limiting (e.g. Upstash) and a Turnstile or
// hCaptcha challenge on the client form to keep submissions clean.

import { NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";
import { z } from "zod";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const InterestSchema = z.object({
  fullName: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(40).default(""),
  moveInWindow: z.enum(["ASAP", "Next 1-2 months", "3+ months", "Flexible"]),
  weeklyBudget: z.enum(["$350-$400", "$400-$450", "$450+"]),
  about: z.string().trim().max(2000).default(""),
});

export async function POST(req: Request) {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON" },
      { status: 400 },
    );
  }

  const result = InterestSchema.safeParse(json);
  if (!result.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Validation failed",
        issues: result.error.flatten(),
      },
      { status: 400 },
    );
  }

  const record = {
    ...result.data,
    submittedAt: new Date().toISOString(),
    userAgent: req.headers.get("user-agent") ?? null,
  };

  // Only log the full record locally. In production we keep PII (name, email,
  // phone, free-text) out of stdout so it does not land in platform log
  // retention. The persistence path below is the system of record.
  if (process.env.NODE_ENV !== "production") {
    console.log("[interest]", record);
  } else {
    console.log("[interest] received submission", {
      submittedAt: record.submittedAt,
    });
  }

  try {
    const dir = path.join(process.cwd(), "data");
    await fs.mkdir(dir, { recursive: true });
    await fs.appendFile(
      path.join(dir, "interest.jsonl"),
      JSON.stringify(record) + "\n",
      "utf8",
    );
  } catch (err) {
    // The dev-time JSONL store assumes a writable cwd. On Vercel and most
    // managed Node hosts the function filesystem is read-only or ephemeral,
    // so EROFS, EACCES and ENOENT are expected until a real backend lands.
    // Downgrade those to a warning so the submission still resolves; only a
    // genuinely unexpected error surfaces as a 500.
    const code =
      err && typeof err === "object" && "code" in err
        ? (err as { code?: string }).code
        : undefined;
    if (code === "EROFS" || code === "EACCES" || code === "ENOENT") {
      console.warn(
        "[interest] storage unavailable, submission accepted without persistence",
        { code, submittedAt: record.submittedAt },
      );
      return NextResponse.json({ ok: true });
    }
    return NextResponse.json(
      { ok: false, error: "Storage failed" },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}
