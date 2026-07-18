export function VerifiedBadge() {
  return (
    <span className="inline-flex items-center gap-1 bg-sage/15 text-sage font-display font-semibold text-xs px-2.5 py-1 rounded-full">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
        <path
          d="M5 13l4 4L19 7"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      Verified
    </span>
  )
}

export function GenesisBadge() {
  return (
    <span className="inline-flex items-center gap-1 bg-burnt/12 text-burnt font-display font-semibold text-xs px-2.5 py-1 rounded-full">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l2.4 7.2H22l-6 4.6 2.3 7.2L12 16.4 5.7 21l2.3-7.2-6-4.6h7.6z" />
      </svg>
      Genesis Artist
    </span>
  )
}
