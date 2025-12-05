export default function Licence() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Licence</h1>
      <p className="text-gray-700 dark:text-gray-300">
        Sauf mention contraire, le <strong>code</strong> est diffusé sous licence
        {" "}
        <a className="underline" href="https://opensource.org/license/mit/" target="_blank" rel="noreferrer">MIT</a>
        {" "}et les <strong>contenus</strong> sous licence
        {" "}
        <a className="underline" href="https://creativecommons.org/licenses/by/4.0/deed.fr" target="_blank" rel="noreferrer">Creative Commons BY 4.0</a>.
      </p>
      <div className="rounded-lg border p-4 space-y-2 text-sm text-gray-700 dark:text-gray-300">
        <p>
          Attribution attendue: « NIRD – Village Numérique Résistant ».
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Vous pouvez réutiliser, modifier et redistribuer le code (MIT) avec conservation de l’avis de licence.</li>
          <li>Vous pouvez partager et adapter les contenus (CC BY 4.0) en citant la source et en indiquant les modifications.</li>
        </ul>
      </div>
    </section>
  )
}
