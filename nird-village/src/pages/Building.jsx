"use client"

import { useParams, Link } from "react-router-dom"
import { useApp } from "../context/AppContext.jsx"
import { ArrowLeft, CheckCircle, Award } from "lucide-react"

const BUILDINGS = {
  materiel: {
    title: "Matériel: réemploi et reconditionnement",
    tips: [
      "Recenser le parc et identifier les postes pouvant passer sous Linux.",
      "Mettre en place une filière de reconditionnement avec la collectivité.",
      "Prioriser des achats réparables et durables, compatibles Linux.",
    ],
    badge: "Réemploi engagé",
    score: 10,
  },
  linux: {
    title: "Linux: lutter contre l'obsolescence programmée",
    tips: [
      "Tester une clé USB bootable dans une salle info.",
      "Former un binôme enseignant/technicien pour un pilote Linux.",
      "Documenter un guide local d'installation (wiki).",
    ],
    badge: "Pinguin pionnier",
    score: 15,
  },
  libres: {
    title: "Logiciels libres: alternatives ouvertes",
    tips: [
      "Lister 3 alternatives libres aux outils propriétaires utilisés.",
      "Déployer une suite bureautique libre sur 5 postes.",
      "Mutualiser vos fiches-outils dans la Forge.",
    ],
    badge: "Librist·e",
    score: 10,
  },
  donnees: {
    title: "Données / Cloud UE: souveraineté et sobriété",
    tips: [
      "Héberger les données sensibles en UE chez un prestataire conforme.",
      "Activer le chiffrement et des sauvegardes régulières.",
      "Évaluer l'empreinte carbone des services utilisés.",
    ],
    badge: "Garde des données",
    score: 10,
  },
  pedagogie: {
    title: "Pédagogie: inclusion et sobriété numérique",
    tips: [
      "Intégrer la sobriété numérique dans un cours (séquence courte).",
      "Impliquer les éco-délégués dans la sensibilisation.",
      "Mettre en place des ateliers libres hebdomadaires.",
    ],
    badge: "Pedago-libre",
    score: 10,
  },
  communaute: {
    title: "Communauté: communs et entraide",
    tips: [
      "Rejoindre la communauté NIRD et la Forge des communs.",
      "Partager un retour d'expérience (RETEX) sur un pilote.",
      "Organiser une install-party locale.",
    ],
    badge: "Bâtisseur de communs",
    score: 10,
  },
}

export default function Building() {
  const { id } = useParams()
  const { addBadge, addScore, markStep, setProgress, state } = useApp()
  const b = BUILDINGS[id]

  if (!b) {
    return (
      <section className="space-y-4">
        <h1 className="text-2xl font-bold">Bâtiment introuvable</h1>
        <p>
          Retour au{" "}
          <Link className="underline text-primary" to="/village">
            village
          </Link>
          .
        </p>
      </section>
    )
  }

  const complete = () => {
    addScore(b.score)
    addBadge(b.badge)
    markStep(id)
    const done = Object.keys({ ...state.completedSteps, [id]: true }).length
    setProgress(Math.round((done / Object.keys(BUILDINGS).length) * 100))
  }

  const already = !!state.completedSteps[id]

  return (
    <section className="space-y-8 animate-in fade-in duration-700">
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-bold">{b.title}</h1>
        <Link
          className="flex items-center gap-2 px-4 py-2 rounded-xl border border-border hover:border-primary hover:bg-primary/5 transition-all text-sm font-medium"
          to="/village"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour
        </Link>
      </div>

      <div className="rounded-2xl bg-card border border-border/50 p-8 shadow-lg">
        <h3 className="font-semibold text-lg mb-4 text-primary">Actions recommandées</h3>
        <ul className="space-y-3">
          {b.tips.map((t, i) => (
            <li key={i} className="flex items-start gap-3 text-muted-foreground leading-relaxed">
              <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap gap-4">
        <button
          onClick={complete}
          disabled={already}
          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-secondary text-secondary-foreground font-semibold hover:bg-secondary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl"
        >
          <Award className="w-5 h-5" />
          {already ? "Déjà validé" : `Valider et gagner +${b.score} pts`}
        </button>
        <Link
          to="/defis"
          className="flex items-center gap-2 px-6 py-3 rounded-xl border border-border hover:border-accent hover:bg-accent/5 transition-all font-medium"
        >
          Voir mes badges
        </Link>
      </div>
    </section>
  )
}
