"use client"

import VillageMap from "../components/VillageMap.jsx"
import { MapPin } from "lucide-react"

export default function Village() {
  return (
    <section className="space-y-10 animate-in fade-in duration-700">
      <div className="space-y-5">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-primary/15 to-primary/5 shadow-lg shadow-primary/20">
            <MapPin className="w-7 h-7 text-primary" />
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Le Village
          </h1>
        </div>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed text-pretty">
          Cliquez sur les zones de la carte ou utilisez les boutons pour visiter chaque "bâtiment" et découvrir des
          actions concrètes pour rendre votre établissement plus autonome.
        </p>
      </div>

      <div className="relative rounded-3xl bg-gradient-to-br from-card via-card to-primary/5 border-2 border-border/60 p-8 shadow-2xl overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-secondary/10 rounded-full blur-3xl -z-10" />
        <div className="relative">
          <VillageMap />
        </div>
      </div>
    </section>
  )
}
