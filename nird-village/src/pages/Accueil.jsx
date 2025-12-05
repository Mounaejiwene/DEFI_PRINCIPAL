"use client"

import { Link } from "react-router-dom"
import { useApp } from "../context/AppContext.jsx"
import ProgressBar from "../components/ProgressBar.jsx"
import { Sparkles, Map, Trophy, ArrowRight, Zap, Target } from "lucide-react"

export default function Accueil() {
  const { state } = useApp()

  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background to-primary/8">
      <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-32">
        {/* Animated background orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-gradient-to-br from-primary via-primary/30 to-transparent rounded-full blur-3xl opacity-50 animate-glow-pulse" />
          <div
            className="absolute -bottom-32 -left-32 w-96 h-96 bg-gradient-to-br from-accent via-accent/30 to-transparent rounded-full blur-3xl opacity-40 animate-glow-pulse"
            style={{ animationDelay: "1s" }}
          />
          <div className="absolute top-1/2 right-1/4 w-72 h-72 bg-gradient-to-br from-secondary via-secondary/20 to-transparent rounded-full blur-3xl opacity-30 animate-float" />
        </div>

        <div className="relative max-w-6xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/40 backdrop-blur-md hover:border-primary/60 transition-colors">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm font-bold text-primary">NIRD - Révolution Numérique</span>
          </div>

          {/* Main Heading */}
          <div className="space-y-4">
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tight text-balance leading-tight">
              <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                Le Village Numérique
              </span>
              <br />
              <span className="bg-gradient-to-r from-secondary via-primary to-accent bg-clip-text text-transparent">
                Résistant
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed font-light">
              Découvrez comment votre établissement peut{" "}
              <span className="font-semibold text-primary">réduire ses dépendances</span> aux Big Tech et entrer dans
              une démarche <span className="font-bold text-accent">NIRD</span> — Numérique Inclusif, Responsable et
              Durable.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Link
              to="/village"
              className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-primary to-accent text-white font-semibold shadow-lg shadow-primary/40 hover:shadow-xl hover:shadow-primary/50 transition-all duration-300 hover:scale-105 hover:-translate-y-1"
            >
              <span className="relative flex items-center gap-2">
                <Map className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                Explorer le Village
              </span>
            </Link>

            <Link
              to="/quiz"
              className="group relative px-8 py-4 rounded-full border-2 border-secondary bg-transparent text-secondary font-semibold hover:bg-secondary/10 transition-all duration-300 hover:scale-105"
            >
              <span className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 group-hover:scale-125 transition-transform" />
                Tester NIRD
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="relative px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
            {/* Card 1: Village */}
            <Link to="/village" className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary via-accent to-primary opacity-75 rounded-2xl blur-lg group-hover:opacity-100 transition-all duration-500 -z-10" />
              <div className="relative h-full rounded-2xl overflow-hidden bg-card border border-border/60 p-8 sm:p-10">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative space-y-6 h-full flex flex-col">
                  <div className="inline-flex w-fit p-4 rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 text-primary group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                    <Map className="w-8 h-8" />
                  </div>

                  <div>
                    <h2 className="text-3xl sm:text-4xl font-black mb-3 text-foreground group-hover:text-primary transition-colors duration-300">
                      Explorer le Village
                    </h2>
                    <p className="text-foreground/70 text-base leading-relaxed">
                      Plongez dans une expérience interactive. Cliquez sur les bâtiments et découvrez des actions
                      concrètes pour votre transformation numérique durable.
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-primary font-semibold mt-auto pt-4 group-hover:gap-3 transition-all duration-300">
                    <span>Commencer l'exploration</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                  </div>
                </div>
              </div>
            </Link>

            {/* Card 2: Quiz */}
            <Link to="/quiz" className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-secondary via-primary to-secondary opacity-75 rounded-2xl blur-lg group-hover:opacity-100 transition-all duration-500 -z-10" />
              <div className="relative h-full rounded-2xl overflow-hidden bg-card border border-border/60 p-8 sm:p-10">
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative space-y-6 h-full flex flex-col">
                  <div className="inline-flex w-fit p-4 rounded-xl bg-gradient-to-br from-secondary/20 to-primary/10 text-secondary group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                    <Sparkles className="w-8 h-8" />
                  </div>

                  <div>
                    <h2 className="text-3xl sm:text-4xl font-black mb-3 text-foreground group-hover:text-secondary transition-colors duration-300">
                      Quiz NIRD
                    </h2>
                    <p className="text-foreground/70 text-base leading-relaxed">
                      Évaluez votre niveau de dépendance aux Big Tech. Obtenez des recommandations personnalisées et
                      progressez vers une autonomie numérique.
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-secondary font-semibold mt-auto pt-4 group-hover:gap-3 transition-all duration-300">
                    <span>Se tester maintenant</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="relative px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-accent/10 via-background to-primary/5 border border-accent/30 backdrop-blur-sm p-10 sm:p-12">
            {/* Accent orbs */}
            <div className="absolute -top-20 -right-20 w-48 h-48 bg-gradient-to-br from-accent via-accent/40 to-transparent rounded-full blur-3xl opacity-40 -z-10" />
            <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-gradient-to-br from-primary via-primary/40 to-transparent rounded-full blur-3xl opacity-40 -z-10" />

            <div className="relative space-y-8">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-gradient-to-br from-accent/30 to-accent/10">
                  <Trophy className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-3xl sm:text-4xl font-black text-foreground">Votre Progression</h3>
              </div>

              <div className="space-y-3">
                <ProgressBar progress={state.progress} />
                <p className="text-sm font-semibold text-foreground/60">{state.progress}% de votre parcours complété</p>
              </div>

              <div className="grid grid-cols-2 gap-6 sm:gap-8">
                {/* Score Card */}
                <div className="relative rounded-2xl p-6 sm:p-8 bg-gradient-to-br from-primary/15 to-primary/5 border border-primary/30 group hover:border-primary/60 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative space-y-2">
                    <span className="text-xs sm:text-sm font-bold text-primary/70 uppercase tracking-wider">
                      Score Total
                    </span>
                    <span className="text-4xl sm:text-5xl font-black text-primary">{state.score}</span>
                  </div>
                </div>

                {/* Badges Card */}
                <div className="relative rounded-2xl p-6 sm:p-8 bg-gradient-to-br from-accent/15 to-accent/5 border border-accent/30 group hover:border-accent/60 hover:shadow-lg hover:shadow-accent/20 transition-all duration-300 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative space-y-2">
                    <span className="text-xs sm:text-sm font-bold text-accent/70 uppercase tracking-wider">Badges</span>
                    <span className="text-4xl sm:text-5xl font-black text-accent">{state.badges.length}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-balance bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Prêt à Transformer Votre Établissement?
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto leading-relaxed">
              Rejoignez les institutions qui adoptent une approche numérique plus durable, responsable et inclusive.
              Commencez votre voyage NIRD dès aujourd'hui.
            </p>
          </div>

          <Link
            to="/village"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-secondary to-primary text-white font-bold shadow-lg shadow-secondary/40 hover:shadow-xl hover:shadow-secondary/50 transition-all duration-300 hover:scale-105 hover:-translate-y-1"
          >
            <Target className="w-5 h-5" />
            Commencer Maintenant
          </Link>
        </div>
      </section>
    </main>
  )
}
