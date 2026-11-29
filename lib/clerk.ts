// Clerk is optional until the keys are in the environment, so the rest of the
// site still builds and runs without them.
export const clerkEnabled = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY)
