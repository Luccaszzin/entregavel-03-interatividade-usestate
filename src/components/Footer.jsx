export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/70 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 dark:text-slate-400">
        <p>
          <span className="font-semibold text-slate-700 dark:text-slate-200">Trilha React</span> · Entregável 3 —
          Interatividade e useState
        </p>
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span>React 18</span>
          <span aria-hidden="true">·</span>
          <span>Vite 5</span>
          <span aria-hidden="true">·</span>
          <span>Tailwind CSS 3</span>
          <span aria-hidden="true">·</span>
          <a
            href="https://github.com/Luccaszzin"
            className="font-medium text-indigo-600 underline-offset-4 transition hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-indigo-400"
          >
            Lucas · Luccaszzin
          </a>
        </p>
      </div>
    </footer>
  )
}
