import { getLetterCount } from "@/lib/letters"

export default async function LetterCounter() {
  const count = await getLetterCount()
  return (
    <p className="text-sm text-zinc-400">
      <span className="text-cyan-400 font-bold text-lg">{count.toLocaleString()}</span>{" "}
      {count === 1 ? "letter" : "letters"} out there
    </p>
  )
}
