import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'nird_village_state_v1'

const defaultState = {
  score: 0,
  progress: 0, // 0..100
  badges: [], // strings
  completedSteps: {}, // { stepId: true }
  theme: 'light',
}

const AppContext = createContext({
  state: defaultState,
  addScore: () => {},
  setProgress: () => {},
  addBadge: () => {},
  markStep: () => {},
  reset: () => {},
  toggleTheme: () => {},
})

export function AppProvider({ children }) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : defaultState
    } catch {
      return defaultState
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {}
  }, [state])

  // Apply dark mode class to the root element
  useEffect(() => {
    try {
      const root = document.documentElement
      if (state.theme === 'dark') root.classList.add('dark')
      else root.classList.remove('dark')
    } catch {}
  }, [state.theme])

  const api = useMemo(() => ({
    state,
    addScore: (delta) => setState((s) => ({ ...s, score: Math.max(0, s.score + delta) })),
    setProgress: (p) => setState((s) => ({ ...s, progress: Math.min(100, Math.max(0, p)) })),
    addBadge: (name) => setState((s) => (
      s.badges.includes(name) ? s : { ...s, badges: [...s.badges, name] }
    )),
    markStep: (id) => setState((s) => ({ ...s, completedSteps: { ...s.completedSteps, [id]: true } })),
    reset: () => setState(defaultState),
    toggleTheme: () => setState((s) => ({ ...s, theme: s.theme === 'dark' ? 'light' : 'dark' })),
  }), [state])

  return <AppContext.Provider value={api}>{children}</AppContext.Provider>
}

export function useApp() {
  return useContext(AppContext)
}
