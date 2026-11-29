import { cookies } from "next/headers"
import { clerkEnabled } from "@/lib/clerk"

export const GUEST_COOKIE = "cl_guest"

export type Viewer =
  | { kind: "user"; name: string }
  | { kind: "guest"; name: string }
  | null

// Signed-in Clerk user first, then the guest cookie.
export async function getViewer(): Promise<Viewer> {
  if (clerkEnabled) {
    const { currentUser } = await import("@clerk/nextjs/server")
    const user = await currentUser()
    if (user) {
      // Display name only. The email stays private and is never read here.
      const name = user.username ?? user.firstName ?? "Friend"
      return { kind: "user", name }
    }
  }
  const jar = await cookies()
  if (jar.get(GUEST_COOKIE)?.value === "1") return { kind: "guest", name: "Guest" }
  return null
}
