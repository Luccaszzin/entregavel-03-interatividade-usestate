import clsx from 'clsx'

// Badge reutilizável: mostra uma contagem curta em formato de "pílula".
// O texto para leitores de tela vem de `rotulo`, então o número sozinho nunca fica sem contexto.
export default function Badge({ valor = 0, rotulo = 'itens no carrinho', className }) {
  const vazio = valor === 0

  return (
    <span
      className={clsx(
        'inline-flex min-w-[1.5rem] items-center justify-center rounded-full px-1.5 py-0.5 text-xs font-semibold tabular-nums transition',
        vazio
          ? 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
          : 'bg-indigo-600 text-white',
        className,
      )}
    >
      <span className="sr-only">{rotulo}: </span>
      {valor > 99 ? '99+' : valor}
    </span>
  )
}
