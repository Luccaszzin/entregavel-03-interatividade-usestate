import Badge from './Badge.jsx'
import formatarPreco from '../lib/formatarPreco.js'

export default function Carrinho({
  itens,
  totalItens,
  valorTotal,
  onAlterarQuantidade,
  onRemover,
  onLimpar,
}) {
  const vazio = itens.length === 0

  return (
    <section
      aria-labelledby="titulo-carrinho"
      className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 id="titulo-carrinho" className="text-lg font-semibold text-slate-900 dark:text-white">
            Carrinho
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {vazio
              ? 'Nenhum item por aqui ainda.'
              : `${totalItens} ${totalItens === 1 ? 'item selecionado' : 'itens selecionados'}`}
          </p>
        </div>
        {!vazio && (
          <button
            type="button"
            onClick={onLimpar}
            className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-500 transition hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 dark:text-slate-400 dark:hover:bg-red-500/10 dark:hover:text-red-400 dark:focus-visible:ring-offset-slate-900"
          >
            Limpar carrinho
          </button>
        )}
      </div>

      {vazio ? (
        <div className="mt-6 flex flex-1 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50/60 px-6 py-10 text-center dark:border-slate-700 dark:bg-slate-950/40">
          <span
            aria-hidden="true"
            className="mb-1 grid h-14 w-14 place-items-center rounded-full bg-white text-2xl shadow-sm ring-1 ring-slate-100 dark:bg-slate-900 dark:ring-slate-800"
          >
            🛒
          </span>
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Seu carrinho está vazio</p>
          <p className="max-w-xs text-sm leading-relaxed text-slate-500 dark:text-slate-400">
            Escolha um produto no catálogo e ele aparece aqui com quantidade, subtotal e total sempre atualizados.
          </p>
          <a
            href="#produtos"
            className="mt-2 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
          >
            Adicionar produtos
          </a>
        </div>
      ) : (
        <>
          <ul className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
            {itens.map((item) => (
              <li key={item.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-slate-50 text-xl ring-1 ring-slate-100 dark:bg-slate-800 dark:ring-slate-700"
                  >
                    {item.emoji}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">{item.nome}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {item.categoria} · {formatarPreco(item.preco)} cada
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 sm:justify-end">
                  <div className="inline-flex items-center rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-950">
                    <button
                      type="button"
                      onClick={() => onAlterarQuantidade(item.id, -1)}
                      aria-label={`Diminuir quantidade de ${item.nome}`}
                      className="grid h-9 w-9 place-items-center rounded-l-xl text-slate-600 transition hover:bg-slate-50 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-indigo-300"
                    >
                      -
                    </button>
                    <span className="w-9 text-center text-sm font-semibold tabular-nums text-slate-800 dark:text-slate-100">
                      {item.quantidade}
                    </span>
                    <button
                      type="button"
                      onClick={() => onAlterarQuantidade(item.id, 1)}
                      aria-label={`Aumentar quantidade de ${item.nome}`}
                      className="grid h-9 w-9 place-items-center rounded-r-xl text-slate-600 transition hover:bg-slate-50 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-indigo-300"
                    >
                      +
                    </button>
                  </div>

                  <span className="w-24 text-right text-sm font-semibold tabular-nums text-slate-900 dark:text-white">
                    {formatarPreco(item.preco * item.quantidade)}
                  </span>

                  <button
                    type="button"
                    onClick={() => onRemover(item.id)}
                    aria-label={`Remover ${item.nome} do carrinho`}
                    className="grid h-9 w-9 place-items-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 dark:text-slate-500 dark:hover:bg-red-500/10 dark:hover:text-red-400"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4"
                    >
                      <path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13M10 11v6M14 11v6" />
                    </svg>
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-2 border-t border-slate-200 pt-4 dark:border-slate-800">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Total geral
                </p>
                <p className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {formatarPreco(valorTotal)}
                </p>
              </div>
              <Badge valor={totalItens} rotulo="itens" className="mb-1" />
            </div>
            <a
              href="#checkout"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
            >
              Finalizar compra
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </>
      )}
    </section>
  )
}
