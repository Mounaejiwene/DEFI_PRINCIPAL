import { Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import ChatWidget from './components/ChatWidget.jsx'
import Footer from './components/Footer.jsx'
import Accueil from './pages/Accueil.jsx'
import Demarche from './pages/Demarche.jsx'
import Village from './pages/Village.jsx'
import Building from './pages/Building.jsx'
import Quiz from './pages/Quiz.jsx'
import Defis from './pages/Defis.jsx'
import Licence from './pages/Licence.jsx'
import Profile from './pages/Profile.jsx'
import Ressources from './pages/Ressources.jsx'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-4 py-6">
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/demarche" element={<Demarche />} />
            <Route path="/ressources" element={<Ressources />} />
            <Route path="/village" element={<Village />} />
            <Route path="/village/:id" element={<Building />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/defis" element={<Defis />} />
            <Route path="/licence" element={<Licence />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
      </main>
      <Footer />
      <ChatWidget />
    </div>
  )
}

export default App

