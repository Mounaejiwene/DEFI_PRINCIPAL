"use client"

export default function ProgressBar({ progress }) {
  return (
    <div className="relative w-full h-3 bg-muted rounded-full overflow-hidden">
      <div
        className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary via-secondary to-accent rounded-full transition-all duration-700 ease-out"
        style={{ width: `${progress}%` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
    </div>
  )
}
