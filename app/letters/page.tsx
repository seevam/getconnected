import type { Metadata } from "next"
import Link from "next/link"
import { PenLine, Map } from "lucide-react"
import { getViewer } from "@/lib/viewer"
import LetterCounter from "@/components/letters/LetterCounter"
import GhostAvatar from "@/components/letters/GhostAvatar"

export const metadata: Metadata = { title: "Connected Letters" }
export const dynamic = "force-dynamic"

export default async function LettersPage() {
  const viewer = await getViewer()
  const writeHref = viewer ? "/letters/write" : "/letters/sign-up"
  const mapHref = viewer ? "/letters/map" : "/letters/sign-in"

  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 pt-28 pb-20 text-center">
      {viewer && (
        <div className="flex items-center justify-center gap-2 mb-6 text-sm text-zinc-400">
          <GhostAvatar size={28} /> {viewer.name}
        </div>
      )}
      <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
        Connected <span className="gradient-text">Letters</span>
      </h1>
      <p className="text-zinc-400 max-w-xl mx-auto leading-relaxed mb-6">
        Write a letter to someone you&apos;ll never meet, or read the ones that are already out there.
      </p>
      <div className="mb-10"><LetterCounter /></div>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link href={writeHref} className="px-6 py-3 rounded-xl bg-cyan-400 text-[#09090b] font-semibold hover:bg-cyan-300 transition-colors text-sm inline-flex items-center justify-center gap-2">
          <PenLine size={15} /> Write your own letter
        </Link>
        <Link href={mapHref} className="px-6 py-3 rounded-xl border border-zinc-700 text-zinc-300 font-semibold hover:bg-zinc-800 transition-colors text-sm inline-flex items-center justify-center gap-2">
          <Map size={15} /> Explore the map
        </Link>
      </div>
    </section>
  )
}
