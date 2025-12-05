"use client"

import Badge from "../components/Badge.jsx"
import { useApp } from "../context/AppContext.jsx"
import { Trophy, Target, RefreshCw, Award, TrendingUp } from "lucide-react"

export default function Defis() {
  const { state, reset } = useApp()

  const badges = state.badges.length ? (
    <div className="flex flex-wrap gap-3">
      {state.badges.map((b) => (
        <Badge key={b} label={b} />
      ))}
    </div>
  ) : (
    <p className="text-muted-foreground text-lg">Aucun badge pour le moment. Explorez le village et faites le quiz !</p>
  )

  return (
    <section className="space-y-10 animate-in fade-in duration-700">
      <div className="flex items-center gap-4">
        <div className="p-3 rounded-2xl bg-gradient-to-br from-accent/15 to-accent/5 shadow-lg shadow-accent/20">
          <Trophy className="w-7 h-7 text-accent" />
        </div>
        <h1 className="text-5xl font-bold bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">
          Mes défis & badges
        </h1>
      </div>

      <div className="relative rounded-3xl bg-gradient-to-br from-card via-primary/5 to-accent/5 border-2 border-border/60 p-10 shadow-2xl overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/10 rounded-full blur-3xl -z-10" />
        <div className="relative space-y-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="relative rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 p-6 overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
              <div className="relative flex items-center gap-4">
                <div className="p-3 rounded-xl bg-primary/15 text-primary">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Score total</p>
                  <p className="text-4xl font-bold text-primary">{state.score}</p>
                </div>
              </div>
            </div>
            <div className="relative rounded-2xl bg-gradient-to-br from-secondary/10 to-secondary/5 border border-secondary/20 p-6 overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/10 rounded-full blur-2xl" />
              <div className="relative flex items-center gap-4">
                <div className="p-3 rounded-xl bg-secondary/15 text-secondary">
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Progression</p>
                  <p className="text-4xl font-bold text-secondary">{state.progress}%</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4 p-6 rounded-2xl bg-accent/5 border border-accent/20">
            <h2 className="text-xl font-bold flex items-center gap-3">
              <Award className="w-6 h-6 text-accent" />
              Badges collectés
            </h2>
            {badges}
          </div>

          <button
            onClick={reset}
            className="flex items-center gap-3 px-6 py-3 rounded-xl border-2 border-border hover:border-destructive hover:bg-destructive/5 transition-all hover:scale-105 font-medium"
          >
            <RefreshCw className="w-5 h-5" />
            Réinitialiser ma progression
          </button>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Target className="w-6 h-6 text-primary" />
          Défis à relever
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="group relative rounded-2xl bg-gradient-to-br from-card to-primary/5 border-2 border-border p-6 hover:border-primary/60 hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 hover:scale-[1.02]">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
            <div className="relative flex items-start gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg group-hover:text-primary transition-colors">Tester Linux</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
              Démarrez une clé USB live et testez sur un poste.
            </p>
          </div>

          <div className="group relative rounded-2xl bg-gradient-to-br from-card to-secondary/5 border-2 border-border p-6 hover:border-secondary/60 hover:shadow-xl hover:shadow-secondary/20 transition-all duration-300 hover:scale-[1.02]">
            <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/10 rounded-full blur-2xl" />
            <div className="relative flex items-start gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-secondary/10 text-secondary group-hover:scale-110 transition-transform">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg group-hover:text-secondary transition-colors">Inventaire du parc</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
              Recensez 20 postes et identifiez les candidats au réemploi.
            </p>
          </div>

          <div className="group relative rounded-2xl bg-gradient-to-br from-card to-accent/5 border-2 border-border p-6 hover:border-accent/60 hover:shadow-xl hover:shadow-accent/20 transition-all duration-300 hover:scale-[1.02]">
            <div className="absolute top-0 right-0 w-24 h-24 bg-accent/10 rounded-full blur-2xl" />
            <div className="relative flex items-start gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-accent/10 text-accent group-hover:scale-110 transition-transform">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg group-hover:text-accent transition-colors">Alternatives libres</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
              Notez 3 outils libres à déployer en priorité.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
