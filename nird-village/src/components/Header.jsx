"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import { useApp } from "../context/AppContext.jsx"
import { Home, Building2, BookOpen, Target, FileText, User, Sun, Moon, Menu, X, MessageCircle } from "lucide-react"

export default function Header() {
  const { state, toggleTheme } = useApp()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  const navLinks = [
    { to: "/", icon: Home, label: "Accueil" },
    { to: "/village", icon: Building2, label: "Village" },
    { to: "/quiz", icon: BookOpen, label: "Quiz" },
    { to: "/defis", icon: Target, label: "Défis" },
    { to: "/demarche", icon: FileText, label: " NIRD" },
    { to: "/ressources", icon: FileText, label: "Ressources" },
    { to: "/profile", icon: User, label: "Profil" },
  ]

  return (
    <header className="w-full border-b border-blue-100 dark:border-blue-900/30 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
        <Link
          to="/"
          onClick={closeMobileMenu}
          className="font-bold text-lg sm:text-xl bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent hover:from-blue-700 hover:to-cyan-600 transition-all duration-300"
        >
          <span className="hidden sm:inline">Village Numérique Résistant</span>
          <span className="sm:hidden">VNR</span>
        </Link>

        <div className="hidden lg:flex items-center gap-6">
          <nav className="flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                  <span>{link.label}</span>
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/30 dark:to-cyan-900/30 border border-blue-200 dark:border-blue-800">
              <span className="text-xs font-semibold text-blue-700 dark:text-blue-300">Score: {state.score}</span>
              <span className="text-xs text-gray-400">•</span>
              <span className="text-xs font-semibold text-cyan-600 dark:text-cyan-400">{state.progress}%</span>
            </div>

            <button
              onClick={() => window.dispatchEvent(new Event('open-chat'))}
              className="p-2 rounded-lg bg-blue-50 dark:bg-blue-900/30 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors duration-200"
              aria-label="Ouvrir le chat"
              title="Ouvrir le chat"
            >
              <MessageCircle className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            </button>

            

            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
              aria-label="Toggle theme"
            >
              {state.theme === "dark" ? (
                <Sun className="w-4 h-4 text-yellow-500" />
              ) : (
                <Moon className="w-4 h-4 text-blue-600" />
              )}
            </button>
          </div>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/30 dark:to-cyan-900/30 border border-blue-200 dark:border-blue-800">
            <span className="text-xs font-semibold text-blue-700 dark:text-blue-300">{state.score}</span>
            <span className="text-xs text-gray-400">•</span>
            <span className="text-xs font-semibold text-cyan-600 dark:text-cyan-400">{state.progress}%</span>
          </div>

          <button
            onClick={() => window.dispatchEvent(new Event('open-chat'))}
            className="p-2 rounded-lg bg-blue-50 dark:bg-blue-900/30 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors duration-200"
            aria-label="Ouvrir le chat"
            title="Ouvrir le chat"
          >
            <MessageCircle className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          </button>

          

          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
            aria-label="Toggle theme"
          >
            {state.theme === "dark" ? (
              <Sun className="w-4 h-4 text-yellow-500" />
            ) : (
              <Moon className="w-4 h-4 text-blue-600" />
            )}
          </button>

          <button
            onClick={toggleMobileMenu}
            className="p-2 rounded-lg bg-blue-50 dark:bg-blue-900/30 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors duration-200"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            ) : (
              <Menu className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            )}
          </button>
        </div>
      </div>

      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="px-4 pb-4 pt-2 space-y-1 bg-white/95 dark:bg-gray-950/95 backdrop-blur-sm border-t border-blue-100 dark:border-blue-900/30">
          {navLinks.map((link) => {
            const Icon = link.icon
            return (
              <Link
                key={link.to}
                to={link.to}
                onClick={closeMobileMenu}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200 active:scale-95"
              >
                <Icon className="w-5 h-5" />
                <span>{link.label}</span>
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
