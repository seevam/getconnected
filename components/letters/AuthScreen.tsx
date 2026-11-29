import Link from "next/link"
import { SignIn, SignUp } from "@clerk/nextjs"
import { clerkEnabled } from "@/lib/clerk"
import LetterCounter from "@/components/letters/LetterCounter"
import GuestButton from "@/components/letters/GuestButton"

export default function AuthScreen({ mode }: { mode: "sign-in" | "sign-up" }) {
  return (
    <div className="max-w-md mx-auto px-4 pt-28 pb-20 flex flex-col items-center gap-6">
      <LetterCounter />
      {clerkEnabled ? (
        mode === "sign-in" ? (
          <SignIn path="/letters/sign-in" routing="path" signUpUrl="/letters/sign-up" fallbackRedirectUrl="/letters" />
        ) : (
          <SignUp path="/letters/sign-up" routing="path" signInUrl="/letters/sign-in" fallbackRedirectUrl="/letters" />
        )
      ) : (
        <p className="text-sm text-amber-400 text-center">
          Sign-in isn&apos;t configured yet. Add the Clerk keys to the environment to enable it.
        </p>
      )}
      <div className="w-full flex items-center gap-3 text-xs text-zinc-600">
        <span className="flex-1 h-px bg-zinc-800" />or<span className="flex-1 h-px bg-zinc-800" />
      </div>
      <GuestButton />
      <Link href="/letters" className="text-xs text-zinc-500 hover:text-zinc-300">Back to Connected Letters</Link>
    </div>
  )
}
