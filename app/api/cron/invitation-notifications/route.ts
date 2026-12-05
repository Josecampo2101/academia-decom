import { timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { processPendingNotifications } from "@/lib/invitations/process-notifications";

function response(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store, max-age=0",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer",
    },
  });
}

function authorized(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  const header = request.headers.get("authorization") ?? "";
  const supplied = header.startsWith("Bearer ") ? header.slice(7) : "";

  if (!secret || !supplied) return false;

  const expected = Buffer.from(secret, "utf8");
  const received = Buffer.from(supplied, "utf8");
  if (expected.length === 0 || expected.length !== received.length) return false;

  return timingSafeEqual(received, expected);
}

async function processNotifications(request: NextRequest) {
  if (!authorized(request)) {
    return response({ error: "No autorizado." }, 401);
  }
  const result = await processPendingNotifications();
  return response(result.body, result.status);
}

export async function GET(request: NextRequest) {
  return processNotifications(request);
}

export async function POST(request: NextRequest) {
  return processNotifications(request);
}
