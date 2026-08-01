import { NextResponse } from "next/server";
import { z } from "zod";
const schema = z.object({ name: z.string().min(2).max(80), email: z.email(), message: z.string().min(10).max(2000) });
export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json().catch(() => ({})));
  if (!parsed.success) return NextResponse.json({ message: "Please complete all fields correctly." }, { status: 400 });
  return NextResponse.json({ message: "Thanks — our team will reply within two working days." });
}
