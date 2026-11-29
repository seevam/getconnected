import { redirect } from "next/navigation"
import { getViewer } from "@/lib/viewer"

export const dynamic = "force-dynamic"
export const metadata = { title: "Letter Map" }

export default async function MapPage() {
  if (!(await getViewer())) redirect("/letters/sign-in")
  return (
    <section className="max-w-2xl mx-auto px-4 pt-28 pb-20 text-center">
      <h1 className="text-3xl font-extrabold mb-4">Explore the map</h1>
      <p className="text-zinc-400">The letter map is coming soon.</p>
    </section>
  )
}
