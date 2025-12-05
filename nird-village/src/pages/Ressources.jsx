"use client"

import { ExternalLink } from "lucide-react"

export default function Ressources() {
  const items = [
    {
      title: "Site officiel NIRD",
      href: "https://nird.forge.apps.education.fr/",
      desc: "Découvrir la démarche NIRD, ses outils et la communauté.",
      type: "site",
    },
    {
      title: "Windows 11 : l’alternative des logiciels libres (France 3 Alpes, 2 min)",
      href: "https://video.echirolles.fr/w/hVykGUtRZqRen6eiutqRvQ",
      desc: "Reportage court illustrant le rôle des logiciels libres à l'école.",
      type: "vidéo",
    },
    {
      title: "Mises à jour de Windows : le logiciel libre comme solution ? (France Inter, 4 min)",
      href: "https://www.radiofrance.fr/franceinter/podcasts/le-grand-reportage-de-france-inter/le-grand-reportage-du-mardi-14-octobre-2025-4136495",
      desc: "Grand reportage expliquant les enjeux d'obsolescence et d'alternatives.",
      type: "audio",
    },
    {
      title: "Logiciel obsolète : l’État obligé de jeter des milliers d’ordinateurs ? (France Info, 3 min)",
      href: "https://www.youtube.com/watch?v=76T8oubek-c",
      desc: "Vidéo sur le gaspillage lié à l'obsolescence logicielle.",
      type: "vidéo",
    },
    {
      title: "L’Ordinateur Obsolète (Back Market, 1 min)",
      href: "https://www.youtube.com/watch?v=S6GLqkhykmA",
      desc: "Capsule humoristique pour sensibiliser à la durabilité.",
      type: "vidéo",
    },
    {
      title: "Article – Voyage au centre du libre éducatif (Café Pédagogique)",
      href: "https://www.cafepedagogique.net/2025/04/27/bruay-labuissiere-voyage-au-centre-du-libre-educatif/",
      desc: "En savoir plus sur le projet NIRD au lycée Carnot.",
      type: "article",
    },
    {
      title: "Linux, c'est facile ! (vidéo 5 min)",
      href: "https://tube-numerique-educatif.apps.education.fr/w/3LXem3XK4asbwZa5R1qGkW",
      desc: "Intervention d'élèves du lycée Carnot.",
      type: "vidéo",
    },
    {
      title: "Projet NIRD par les élèves (vidéo 4 min)",
      href: "https://tube-numerique-educatif.apps.education.fr/w/pZCnzPKTYX2iF38Qh4ZGmq",
      desc: "Présentation synthétique du projet par les élèves.",
      type: "vidéo",
    },
  ]

  return (
    <section className="space-y-10 animate-in fade-in duration-700">
      <div className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight">Ressources</h1>
        <p className="text-foreground/70 max-w-2xl leading-relaxed">
          Sélection de ressources libres de droit et liens officiels pour comprendre et agir dans la démarche NIRD.
        </p>
      </div>

      <div className="grid gap-5 sm:gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {items.map((it) => (
          <a
            key={it.href}
            href={it.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl bg-card border border-border/60 p-6 sm:p-7 hover:border-primary/60 hover:shadow-lg hover:shadow-primary/10 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-xl group-hover:scale-110 transition-transform ${it.type === 'vidéo' ? 'bg-secondary/10 text-secondary' : it.type === 'audio' ? 'bg-accent/10 text-accent' : it.type === 'article' ? 'bg-primary/10 text-primary' : 'bg-primary/10 text-primary'}`}>
                <ExternalLink className="w-5 h-5" />
              </div>
              <div className="space-y-1.5 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  {it.type && (
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${it.type === 'vidéo' ? 'border-secondary/40 text-secondary' : it.type === 'audio' ? 'border-accent/40 text-accent' : 'border-primary/40 text-primary'}`}>
                      {it.type}
                    </span>
                  )}
                </div>
                <h3 className="font-semibold leading-snug group-hover:text-primary transition-colors break-words">
                  {it.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {it.desc}
                </p>
              </div>
            </div>
          </a>
        ))}
      </div>

      <div className="rounded-2xl bg-card border border-border/60 p-6 sm:p-7">
        <h2 className="font-semibold text-lg mb-2">Licence & réutilisation</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Respectez les licences associées aux contenus. Cette application diffuse ses contenus sous CC BY 4.0 et le code
          sous MIT. Pour contribuer, partagez vos fiches-outils et retours d'expérience sur la Forge des communs.
        </p>
      </div>
    </section>
  )
}
