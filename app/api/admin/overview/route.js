import { NextResponse } from "next/server";
import { requireAdmin } from "../../../../lib/auth";
import { listCollection } from "../../../../lib/db";

export async function GET(request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const enquiries = await listCollection("enquiries");
  return NextResponse.json({ enquiries });
}
