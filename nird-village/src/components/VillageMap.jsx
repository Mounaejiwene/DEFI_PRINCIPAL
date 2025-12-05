"use client"

import { Link } from "react-router-dom"
import { Building2, Server, Package, Cloud, GraduationCap, Users } from "lucide-react"

const BUILDINGS = [
  {
    id: "materiel",
    name: "Matériel",
    icon: Building2,
    color: "from-blue-500/20 to-blue-600/20 hover:border-blue-500/50 hover:shadow-blue-500/20",
    iconColor: "text-blue-500",
  },
  {
    id: "linux",
    name: "Linux",
    icon: Server,
    color: "from-purple-500/20 to-purple-600/20 hover:border-purple-500/50 hover:shadow-purple-500/20",
    iconColor: "text-purple-500",
  },
  {
    id: "libres",
    name: "Logiciels libres",
    icon: Package,
    color: "from-green-500/20 to-green-600/20 hover:border-green-500/50 hover:shadow-green-500/20",
    iconColor: "text-green-500",
  },
  {
    id: "donnees",
    name: "Données / Cloud UE",
    icon: Cloud,
    color: "from-cyan-500/20 to-cyan-600/20 hover:border-cyan-500/50 hover:shadow-cyan-500/20",
    iconColor: "text-cyan-500",
  },
  {
    id: "pedagogie",
    name: "Pédagogie",
    icon: GraduationCap,
    color: "from-orange-500/20 to-orange-600/20 hover:border-orange-500/50 hover:shadow-orange-500/20",
    iconColor: "text-orange-500",
  },
  {
    id: "communaute",
    name: "Communauté",
    icon: Users,
    color: "from-pink-500/20 to-pink-600/20 hover:border-pink-500/50 hover:shadow-pink-500/20",
    iconColor: "text-pink-500",
  },
]

export default function VillageMap() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {BUILDINGS.map((building) => {
        const Icon = building.icon
        return (
          <Link
            key={building.id}
            to={`/village/${building.id}`}
            className={`group relative rounded-2xl bg-gradient-to-br ${building.color} border-2 border-border p-6 hover:shadow-xl transition-all duration-300`}
          >
            <div className="flex flex-col items-center gap-4 text-center">
              <div
                className={`p-4 rounded-xl bg-card/50 ${building.iconColor} group-hover:scale-110 transition-transform`}
              >
                <Icon className="w-8 h-8" />
              </div>
              <h3 className="font-semibold text-lg">{building.name}</h3>
            </div>
          </Link>
        )
      })}
    </div>
  )
}
