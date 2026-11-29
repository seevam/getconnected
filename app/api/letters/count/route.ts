import { NextResponse } from "next/server"
import { getLetterCount } from "@/lib/letters"

export const dynamic = "force-dynamic"

export async function GET() {
  return NextResponse.json({ count: await getLetterCount() })
}
