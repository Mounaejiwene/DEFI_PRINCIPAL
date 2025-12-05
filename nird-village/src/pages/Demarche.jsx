import { Users, ShieldCheck, Leaf, ArrowRight, Info } from "lucide-react"

export default function Demarche() {
  return (
    <section className="space-y-10">
      <div className="space-y-4">
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight">La démarche NIRD</h1>
        <p className="text-foreground/70 max-w-3xl leading-relaxed">
          Pour un Numérique Inclusif, Responsable et Durable dans les établissements scolaires. La démarche NIRD aide les équipes à réduire les dépendances aux Big Tech, à adopter le libre et à prolonger la vie du matériel.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        <div className="rounded-2xl bg-card border border-border/60 p-6 sm:p-7 hover:border-accent/60 transition-colors">
          <div className="flex items-start gap-3 mb-2">
            <div className="p-2.5 rounded-xl bg-primary/10 text-primary"><Users className="w-5 h-5" /></div>
            <h2 className="font-semibold text-lg">Inclusion</h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">Accessibilité, équipements adaptés, culture du libre pour toutes et tous.</p>
        </div>

        <div className="rounded-2xl bg-card border border-border/60 p-6 sm:p-7 hover:border-accent/60 transition-colors">
          <div className="flex items-start gap-3 mb-2">
            <div className="p-2.5 rounded-xl bg-secondary/10 text-secondary"><ShieldCheck className="w-5 h-5" /></div>
            <h2 className="font-semibold text-lg">Responsabilité</h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">Données en UE, sobriété logicielle, transparence des choix techniques.</p>
        </div>

        <div className="rounded-2xl bg-card border border-border/60 p-6 sm:p-7 hover:border-accent/60 transition-colors">
          <div className="flex items-start gap-3 mb-2">
            <div className="p-2.5 rounded-xl bg-accent/10 text-accent"><Leaf className="w-5 h-5" /></div>
            <h2 className="font-semibold text-lg">Durabilité</h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">Réemploi, Linux contre l'obsolescence, maintenance et communs.</p>
        </div>
      </div>

      <div className="rounded-2xl bg-gradient-to-br from-primary/10 via-background to-accent/10 border border-border/60 p-6 sm:p-7">
        <div className="flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-card text-foreground/80"><Info className="w-5 h-5" /></div>
            <p className="text-sm text-foreground/70 max-w-2xl">Commencez petit: explorez le village, faites le quiz pour un diagnostic rapide, puis découvrez les ressources pour agir concrètement.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a href="/village" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:opacity-90">
              Explorer le Village <ArrowRight className="w-4 h-4" />
            </a>
            <a href="/quiz" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-primary/40 text-primary text-sm font-medium hover:bg-primary/10">
              Faire le Quiz <ArrowRight className="w-4 h-4" />
            </a>
            <a href="/ressources" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-accent/40 text-accent text-sm font-medium hover:bg-accent/10">
              Voir les Ressources <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
