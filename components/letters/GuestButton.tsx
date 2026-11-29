"use client"

import { useRouter } from "next/navigation"

// Clerk has no guest mode, so guests get a simple cookie instead of an account.
export default function GuestButton() {
  const router = useRouter()
  return (
    <button
      onClick={() => {
        document.cookie = "cl_guest=1; path=/; max-age=2592000; samesite=lax"
        router.push("/letters")
        router.refresh()
      }}
      className="w-full px-4 py-2.5 rounded-lg border border-zinc-700 text-zinc-300 text-sm font-semibold hover:bg-zinc-800 transition-colors"
    >
      Continue as guest
    </button>
  )
}
