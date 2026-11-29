import { redirect } from "next/navigation"
import { getViewer } from "@/lib/viewer"
import LetterForm from "@/components/letters/LetterForm"

export const dynamic = "force-dynamic"
export const metadata = { title: "Write a Letter" }

export default async function WritePage() {
  const viewer = await getViewer()
  if (!viewer) redirect("/letters/sign-in")
  return (
    <section className="max-w-2xl mx-auto px-4 sm:px-6 pt-28 pb-20">
      <h1 className="text-3xl font-extrabold mb-6">Write your letter</h1>
      <LetterForm author={viewer.name} />
    </section>
  )
}
