import { NextResponse } from "next/server";
import { z } from "zod";
const schema = z.object({ email: z.email(), locale: z.enum(["en", "bn"]).default("en") });
export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json().catch(() => ({})));
  if (!parsed.success) return NextResponse.json({ message: "Please enter a valid email." }, { status: 400 });
  return NextResponse.json({ message: parsed.data.locale === "bn" ? "সাবস্ক্রিপশন সম্পন্ন হয়েছে।" : "You are on the list." });
}
