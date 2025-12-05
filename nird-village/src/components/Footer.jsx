export default function Footer() {
  return (
    <footer className="w-full border-t mt-10">
      <div className="mx-auto max-w-6xl px-4 py-6 text-sm flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} NIRD – Numérique Inclusif, Responsable et Durable. Contenus et code sous licence libre.
        </p>
        <nav className="flex gap-4">
          <a href="https://nird.forge.apps.education.fr/" target="_blank" rel="noreferrer">Site NIRD</a>
          <a href="https://forge.apps.education.fr/" target="_blank" rel="noreferrer">Forge des communs</a>
          <a href="/licence">Licence</a>
        </nav>
      </div>
    </footer>
  )
}
