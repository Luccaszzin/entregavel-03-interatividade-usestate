import { useState } from 'react'

export default function Contador() {
  const [contador, setContador] = useState(0)
  const noZero = contador === 0

  const classesBase =
    'rounded-lg px-3 py-1.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:focus-visible:ring-offset-slate-950'

  return (
    <section
      aria-labelledby="titulo-contador"
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-md">
          <p className="text-xs font-semibold uppercase tracking-wide text-violet-600 dark:text-violet-400">
            Exercício guiado
          </p>
          <h2 id="titulo-contador" className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">
            Contador: o ciclo de re-renderização
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Cada clique em <strong className="font-semibold text-slate-800 dark:text-slate-200">+1</strong> ou{' '}
            <strong className="font-semibold text-slate-800 dark:text-slate-200">-1</strong> chama o atualizador do
            estado. O React agenda um novo render, executa este componente outra vez e pinta o valor atualizado — o
            número na tela é sempre a foto do estado do último render. O botão{' '}
            <strong className="font-semibold text-slate-800 dark:text-slate-200">-1</strong> fica desabilitado em zero
            porque o contador não aceita valores negativos.
          </p>
        </div>

        <div className="flex shrink-0 flex-col items-center gap-4 rounded-xl bg-slate-50 px-6 py-5 ring-1 ring-inset ring-slate-100 dark:bg-slate-950/60 dark:ring-slate-800">
          <span className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            valor atual
          </span>
          <output className="text-5xl font-bold tabular-nums text-indigo-600 dark:text-indigo-400">{contador}</output>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setContador((prev) => Math.max(0, prev - 1))}
              disabled={noZero}
              aria-label="Diminuir o contador em 1"
              className={`${classesBase} border border-slate-300 bg-white text-slate-700 hover:border-indigo-300 hover:text-indigo-700 focus-visible:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-500`}
            >
              -1
            </button>
            <button
              type="button"
              onClick={() => setContador((prev) => prev + 1)}
              aria-label="Aumentar o contador em 1"
              className={`${classesBase} bg-indigo-600 text-white shadow-sm hover:bg-indigo-700 focus-visible:ring-indigo-500`}
            >
              +1
            </button>
            <button
              type="button"
              onClick={() => setContador(0)}
              disabled={noZero}
              className={`${classesBase} bg-slate-100 text-slate-600 hover:bg-slate-200 focus-visible:ring-slate-400 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700`}
            >
              Zerar
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-100 bg-slate-50/60 px-6 py-3 text-xs leading-relaxed text-slate-500 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-400">
        <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] text-indigo-700 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-indigo-300 dark:ring-slate-700">
          const [contador, setContador] = useState(0)
        </code>{' '}
        — a atualização funcional (<code>prev =&gt; prev + 1</code>) sempre parte do valor mais recente, mesmo em
        cliques rápidos.
      </div>
    </section>
  )
}
