// Default avatar for everyone. Custom avatars can replace this later.
export default function GhostAvatar({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      role="img"
      aria-label="Ghost avatar"
      className="rounded-full bg-zinc-800"
    >
      <path
        d="M12 38V22a12 12 0 0 1 24 0v16l-4-3-4 3-4-3-4 3-4-3-4 3z"
        fill="#e4e4e7"
      />
      <circle cx="19" cy="22" r="2.2" fill="#18181b" />
      <circle cx="29" cy="22" r="2.2" fill="#18181b" />
    </svg>
  )
}
