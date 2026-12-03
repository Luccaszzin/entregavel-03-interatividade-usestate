import { useEffect, useState } from 'react'
import clsx from 'clsx'
import formatarPreco from '../lib/formatarPreco.js'

export default function ProdutoCard({ produto, onAdicionar }) {
  const { nome, preco, categoria, emoji, descricao } = produto

  // `sinalDeAdicao` funciona como um contador de cliques: cada clique gera um valor novo,
  // o que reinicia o timer mesmo quando o feedback já está visível.
  const [sinalDeAdicao, setSinalDeAdicao] = useState(0)
  const adicionado = sinalDeAdicao > 0

  useEffect(() => {
    if (sinalDeAdicao === 0) {
      return undefined
    }

    const timer = setTimeout(() => setSinalDeAdicao(0), 1200)

    // Cleanup: se o componente desmontar (ou o efeito rodar de novo) antes dos 1,2 s,
    // o timer é cancelado e não tenta atualizar estado de um componente que não existe mais.
    return () => clearTimeout(timer)
  }, [sinalDeAdicao])

  function adicionar() {
    onAdicionar(produto)
    setSinalDeAdicao((prev) => prev + 1)
  }

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500/60">
      <div className="flex items-start justify-between gap-3">
        <span
          aria-hidden="true"
          className="grid h-12 w-12 place-items-center rounded-xl bg-slate-50 text-2xl ring-1 ring-slate-100 transition group-hover:bg-indigo-50 dark:bg-slate-800 dark:ring-slate-700 dark:group-hover:bg-slate-800"
        >
          {emoji}
        </span>
        <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-indigo-700 ring-1 ring-inset ring-indigo-100 dark:bg-indigo-500/10 dark:text-indigo-300 dark:ring-indigo-500/30">
          {categoria}
        </span>
      </div>

      <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">{nome}</h3>
      <p className="mt-1 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{descricao}</p>

      <div className="mt-5 flex items-center justify-between gap-3">
        <span className="text-lg font-bold text-slate-900 dark:text-white">{formatarPreco(preco)}</span>
        <button
          type="button"
          onClick={adicionar}
          className={clsx(
            'inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900',
            adicionado
              ? 'bg-emerald-600 hover:bg-emerald-700 focus-visible:ring-emerald-500'
              : 'bg-indigo-600 hover:bg-indigo-700 focus-visible:ring-indigo-500',
          )}
        >
          {adicionado ? 'Adicionado ✓' : 'Adicionar'}
        </button>
      </div>

      <span aria-live="polite" className="sr-only">
        {adicionado ? `${nome} adicionado ao carrinho` : ''}
      </span>
    </article>
  )
}
