"use client"

import { Award } from "lucide-react"

export default function Badge({ label }) {
  return (
    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-accent/20 to-accent/10 border border-accent/30 text-accent font-medium text-sm shadow-sm">
      <Award className="w-4 h-4" />
      {label}
    </div>
  )
}
