"use client"

import { Link } from "react-router-dom"
import { useApp } from "../context/AppContext.jsx"
import ProgressBar from "../components/ProgressBar.jsx"
import Badge from "../components/Badge.jsx"
import { User, Trophy, CheckCircle2, ArrowRight } from "lucide-react"

const BUILDING_IDS = ["materiel", "linux", "libres", "donnees", "pedagogie", "communaute"]
const BUILDING_LABELS = {
  materiel: "Matériel",
  linux: "Linux",
  libres: "Logiciels libres",
  donnees: "Données / Cloud UE",
  pedagogie: "Pédagogie",
  communaute: "Communauté",
}

export default function Profile() {
  const { state } = useApp()
  const completed = Object.keys(state.completedSteps).filter((k) => state.completedSteps[k])
  const remaining = BUILDING_IDS.filter((id) => !state.completedSteps[id])

  return (
    <section className="space-y-8 animate-in fade-in duration-700">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-primary/10">
            <User className="w-6 h-6 text-primary" />
          </div>
          <h1 className="text-4xl font-bold">Mon profil NIRD</h1>
        </div>
        <Link to="/defis" className="flex items-center gap-2 text-sm text-primary hover:underline">
          Voir mes défis
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="relative rounded-2xl bg-gradient-to-br from-card via-card to-primary/5 border border-border/50 p-8 shadow-xl overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="relative space-y-6">
          <div className="flex items-center justify-between pb-6 border-b border-border/50">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Score total</p>
              <p className="text-4xl font-bold text-primary">{state.score}</p>
            </div>
            <div className="p-4 rounded-2xl bg-primary/10">
              <Trophy className="w-8 h-8 text-primary" />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="font-medium">Progression</p>
              <p className="text-sm font-semibold text-secondary">{state.progress}%</p>
            </div>
            <ProgressBar progress={state.progress} />
          </div>

          <div className="space-y-3">
            <h2 className="font-semibold flex items-center gap-2">
              <Trophy className="w-5 h-5 text-accent" />
              Badges
            </h2>
            {state.badges.length ? (
              <div className="flex flex-wrap gap-2">
                {state.badges.map((b) => (
                  <Badge key={b} label={b} />
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">Aucun badge pour le moment.</p>
            )}
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl bg-card border border-border/50 p-6 shadow-lg">
          <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-secondary" />
            Étapes terminées ({completed.length}/{BUILDING_IDS.length})
          </h3>
          {completed.length ? (
            <ul className="space-y-2">
              {completed.map((id) => (
                <li key={id} className="flex items-center gap-2 text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                  {BUILDING_LABELS[id] || id}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">Aucune étape validée pour l'instant.</p>
          )}
        </div>

        <div className="rounded-2xl bg-card border border-border/50 p-6 shadow-lg">
          <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <ArrowRight className="w-5 h-5 text-primary" />
            Prochaines étapes
          </h3>
          {remaining.length ? (
            <div className="flex flex-wrap gap-2">
              {remaining.map((id) => (
                <Link
                  key={id}
                  to={`/village/${id}`}
                  className="px-4 py-2 rounded-xl bg-primary/5 text-primary border border-primary/20 hover:bg-primary/10 hover:border-primary/40 transition-all text-sm font-medium"
                >
                  {BUILDING_LABELS[id] || id}
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">Toutes les étapes du village sont validées, bravo !</p>
          )}
        </div>
      </div>
    </section>
  )
}
