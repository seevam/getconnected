import { NextRequest, NextResponse } from "next/server"
import { getViewer } from "@/lib/viewer"

// TODO: persist letters (and feed the counter) once storage is chosen.
export async function POST(req: NextRequest) {
  const viewer = await getViewer()
  if (!viewer) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  const { text } = (await req.json()) as { text?: string }
  if (!text || text.trim().length < 20) {
    return NextResponse.json({ error: "Letter too short" }, { status: 400 })
  }
  console.log(`[Letter] from ${viewer.kind}:${viewer.name}\n${text}`)
  return NextResponse.json({ success: true })
}
