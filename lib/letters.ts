// TODO: replace with a database count once letters are persisted.
// Until then the counter comes from LETTERS_COUNT (set it by hand) or 0.
export async function getLetterCount(): Promise<number> {
  const n = parseInt(process.env.LETTERS_COUNT ?? "0", 10)
  return Number.isFinite(n) && n >= 0 ? n : 0
}
