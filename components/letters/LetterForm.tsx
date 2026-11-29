"use client"

import { useState } from "react"

export default function LetterForm({ author }: { author: string }) {
  const [text, setText] = useState("")
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setStatus("sending")
    const res = await fetch("/api/letters", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    })
    setStatus(res.ok ? "sent" : "error")
  }

  if (status === "sent") return <p className="text-emerald-400">Your letter is on its way. Thank you, {author}.</p>

  return (
    <form onSubmit={submit} className="space-y-4">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        required
        minLength={20}
        rows={10}
        placeholder="Dear stranger..."
        className="w-full rounded-xl bg-zinc-900 border border-zinc-700 p-4 text-sm text-zinc-100 focus:outline-none focus:border-cyan-400"
      />
      <button
        disabled={status === "sending"}
        className="px-6 py-3 rounded-xl bg-cyan-400 text-[#09090b] font-semibold text-sm disabled:opacity-50"
      >
        {status === "sending" ? "Sending..." : "Send letter"}
      </button>
      {status === "error" && <p className="text-rose-400 text-sm">Something went wrong. Please try again.</p>}
    </form>
  )
}
