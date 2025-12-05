"use client"

import { useMemo, useState } from "react"
import { useApp } from "../context/AppContext.jsx"
import { Brain, CheckCircle, Award } from "lucide-react"

const QUESTIONS = [
  {
    id: "os",
    q: "Quel est le système utilisé majoritairement sur les postes ?",
    answers: [
      { label: "Windows 11/10 (licences actives)", points: 0 },
      { label: "Mix Windows + Linux (quelques postes sous Linux)", points: 10 },
      { label: "Majoritairement Linux / tout Linux", points: 20 },
    ],
  },
  {
    id: "reemploi",
    q: "Quelle est la politique de réemploi/reconditionnement ?",
    answers: [
      { label: "Aucune, on remplace à l'obsolescence", points: 0 },
      { label: "Réemploi ponctuel, sans procédure", points: 10 },
      { label: "Réemploi structuré avec partenaires/collectivité", points: 20 },
    ],
  },
  {
    id: "cloud",
    q: "Où sont hébergées les données des services principaux ?",
    answers: [
      { label: "Hors UE, opaque", points: 0 },
      { label: "Prestataire UE partiel", points: 10 },
      { label: "Entièrement en UE, transparence contractuelle", points: 20 },
    ],
  },
  {
    id: "libres",
    q: "Usage de logiciels libres ?",
    answers: [
      { label: "Quasi absent", points: 0 },
      { label: "Présent sur quelques usages (bureautique, navigateur)", points: 10 },
      { label: "Large palette d'outils libres déployés", points: 20 },
    ],
  },
  {
    id: "pedago",
    q: "Pédagogie et sensibilisation à la sobriété numérique ?",
    answers: [
      { label: "Aucune activité dédiée", points: 0 },
      { label: "Sensibilisations ponctuelles", points: 10 },
      { label: "Séquences intégrées + ateliers réguliers", points: 20 },
    ],
  },
  {
    id: "gouv",
    q: "Gouvernance et implication de la communauté (éco-délégués, enseignants, parents) ?",
    answers: [
      { label: "Décisions centralisées, peu de concertation", points: 0 },
      { label: "Groupes de travail informels", points: 10 },
      { label: "Comité de pilotage avec contributeurs identifiés", points: 20 },
    ],
  },
  {
    id: "securite",
    q: "Sécurité, chiffrement et sauvegardes ?",
    answers: [
      { label: "Non systématisés", points: 0 },
      { label: "Partiellement déployés", points: 10 },
      { label: "Procédures formalisées et vérifiées", points: 20 },
    ],
  },
  {
    id: "achat",
    q: "Politique d'achats (réparabilité, sobriété, compatibilité Linux) ?",
    answers: [
      { label: "Critères non pris en compte", points: 0 },
      { label: "Critères présents mais non obligatoires", points: 10 },
      { label: "Critères systématiques dans les achats", points: 20 },
    ],
  },
]

function recommendations(score) {
  if (score <= 40) {
    return [
      "Démarrer un pilote Linux sur 5 postes (clé USB live).",
      "Inventorier votre parc et identifier les machines reconditionnables.",
      "Lister 3 services critiques et vérifier l'hébergement en UE.",
    ]
  }
  if (score <= 100) {
    return [
      "Établir une procédure de réemploi en lien avec la collectivité.",
      "Migrer une salle informatique complète sous Linux.",
      "Déployer une suite bureautique libre et former les équipes.",
    ]
  }
  return [
    "Mutualiser vos bonnes pratiques sur la Forge des communs.",
    "Généraliser l'hébergement en UE avec chiffrement et sauvegardes.",
    "Mettre en place un club/ateliers libres avec les éco-délégués.",
  ]
}

export default function Quiz() {
  const { addBadge, addScore } = useApp()
  const [answers, setAnswers] = useState({})
  const [done, setDone] = useState(false)

  const total = useMemo(() => {
    return QUESTIONS.reduce((acc, q) => acc + (answers[q.id]?.points || 0), 0)
  }, [answers])

  const onSelect = (qid, ans) => {
    setAnswers((a) => ({ ...a, [qid]: ans }))
  }

  const onSubmit = () => {
    setDone(true)
    addScore(total)
    const max = QUESTIONS.length * 20
    const ratio = total / max
    if (ratio >= 0.8) addBadge("Badge NIRD Or")
    else if (ratio >= 0.6) addBadge("Badge NIRD Argent")
    else if (ratio >= 0.4) addBadge("Badge NIRD Bronze")
  }

  return (
    <section className="space-y-8 animate-in fade-in duration-700">
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-secondary/10">
          <Brain className="w-6 h-6 text-secondary" />
        </div>
        <h1 className="text-4xl font-bold">Quiz NIRD</h1>
      </div>

      {!done && (
        <div className="space-y-6">
          {QUESTIONS.map((q, index) => (
            <div
              key={q.id}
              className="group rounded-2xl bg-card border border-border/50 p-6 shadow-lg hover:shadow-xl hover:border-primary/30 transition-all"
            >
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-semibold text-sm">
                  {index + 1}
                </div>
                <div className="flex-1 space-y-4">
                  <p className="font-medium text-lg leading-relaxed">{q.q}</p>
                  <div className="space-y-2">
                    {q.answers.map((a, i) => (
                      <label
                        key={i}
                        className="flex items-start gap-3 p-3 rounded-xl border border-border hover:border-primary/50 hover:bg-primary/5 cursor-pointer transition-all group/option"
                      >
                        <input
                          type="radio"
                          name={q.id}
                          onChange={() => onSelect(q.id, a)}
                          checked={answers[q.id]?.label === a.label}
                          className="mt-0.5 accent-primary"
                        />
                        <span className="text-sm leading-relaxed group-hover/option:text-foreground transition-colors">
                          {a.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
          <button
            onClick={onSubmit}
            className="w-full md:w-auto px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            disabled={Object.keys(answers).length !== QUESTIONS.length}
          >
            <CheckCircle className="w-5 h-5" />
            Voir mon score
          </button>
        </div>
      )}

      {done && (
        <div className="space-y-6">
          <div className="relative rounded-2xl bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 border border-primary/20 p-8 shadow-2xl overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
            <div className="relative space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-4 rounded-2xl bg-primary/20">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold">
                    Score NIRD: {total} / {QUESTIONS.length * 20}
                  </h2>
                  <p className="text-muted-foreground mt-1">
                    {(() => {
                      const max = QUESTIONS.length * 20
                      const ratio = total / max
                      if (ratio >= 0.8) return "Niveau: Or – Excellent niveau d'autonomie et de sobriété."
                      if (ratio >= 0.6) return "Niveau: Argent – Bon niveau, des marges d'amélioration."
                      if (ratio >= 0.4) return "Niveau: Bronze – Débuts prometteurs, poursuivez vos efforts."
                      return "Niveau: Découverte – Commencez par les actions rapides ci-dessous."
                    })()}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-card border border-border/50 p-6 shadow-lg">
            <h3 className="font-semibold text-lg mb-4">Recommandations</h3>
            <ul className="space-y-3">
              {recommendations(total).map((r, i) => (
                <li key={i} className="flex items-start gap-3 text-muted-foreground leading-relaxed">
                  <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  )
}
