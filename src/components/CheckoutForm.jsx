import { useRef, useState } from 'react'
import clsx from 'clsx'
import formatarPreco from '../lib/formatarPreco.js'

const CAMPOS_INICIAIS = { nome: '', email: '', cidade: '' }

const DEFINICAO_CAMPOS = [
  {
    nome: 'nome',
    rotulo: 'Nome completo',
    tipo: 'text',
    autoComplete: 'name',
    placeholder: 'Ana Souza',
  },
  {
    nome: 'email',
    rotulo: 'E-mail',
    tipo: 'email',
    autoComplete: 'email',
    placeholder: 'ana@email.com',
  },
  {
    nome: 'cidade',
    rotulo: 'Cidade',
    tipo: 'text',
    autoComplete: 'address-level2',
    placeholder: 'Fortaleza, CE',
  },
]

function validarCampos(valores) {
  const erros = {}

  if (valores.nome.trim().length < 3) {
    erros.nome = 'Informe seu nome completo'
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valores.email.trim())) {
    erros.email = 'Informe um e-mail válido'
  }

  if (valores.cidade.trim().length === 0) {
    erros.cidade = 'Informe sua cidade'
  }

  return erros
}

export default function CheckoutForm({ itens, totalItens, valorTotal, onConcluirPedido }) {
  const [campos, setCampos] = useState(CAMPOS_INICIAIS)
  const [erros, setErros] = useState({})
  const [pedido, setPedido] = useState(null)
  const refsCampos = useRef({})
  const carrinhoVazio = itens.length === 0

  function alterarCampo(evento) {
    const { name, value } = evento.target

    setCampos((prev) => ({ ...prev, [name]: value }))

    // O erro é limpo apenas no campo que está sendo corrigido. O objeto `proximos`
    // é novo: alterar a cópia não mexe no estado anterior.
    setErros((prev) => {
      if (!prev[name]) {
        return prev
      }
      const proximos = { ...prev }
      delete proximos[name]
      return proximos
    })
  }

  function enviar(evento) {
    evento.preventDefault()

    if (carrinhoVazio) {
      return
    }

    const errosEncontrados = validarCampos(campos)
    setErros(errosEncontrados)

    const primeiroCampoComErro = DEFINICAO_CAMPOS.find((campo) => errosEncontrados[campo.nome])

    if (primeiroCampoComErro) {
      refsCampos.current[primeiroCampoComErro.nome]?.focus()
      return
    }

    // O resumo recebe uma "foto" do pedido: cópia dos itens e dos totais do momento,
    // para continuar verdadeiro mesmo depois de o carrinho ser limpo.
    setPedido({
      nome: campos.nome.trim(),
      email: campos.email.trim(),
      cidade: campos.cidade.trim(),
      itens: itens.map((item) => ({ ...item })),
      totalItens,
      valorTotal,
    })

    onConcluirPedido()
  }

  function novoPedido() {
    setPedido(null)
    setCampos(CAMPOS_INICIAIS)
    setErros({})
  }

  if (pedido) {
    return (
      <section
        aria-labelledby="titulo-checkout"
        className="animate-fade-in rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm dark:border-emerald-500/40 dark:bg-slate-900"
      >
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d="M5 13l4 4L19 7" />
            </svg>
          </span>
          <div>
            <h2 id="titulo-checkout" className="text-lg font-semibold text-slate-900 dark:text-white">
              Pedido confirmado!
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Obrigado, {pedido.nome.split(' ')[0]}. Este é o resumo do que você pediu.
            </p>
          </div>
        </div>

        <dl className="mt-5 space-y-1.5 rounded-xl bg-slate-50 p-4 text-sm dark:bg-slate-950/60">
          <div className="flex justify-between gap-4">
            <dt className="text-slate-500 dark:text-slate-400">Nome</dt>
            <dd className="text-right font-medium text-slate-800 dark:text-slate-100">{pedido.nome}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-slate-500 dark:text-slate-400">E-mail</dt>
            <dd className="truncate text-right font-medium text-slate-800 dark:text-slate-100">{pedido.email}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-slate-500 dark:text-slate-400">Cidade</dt>
            <dd className="text-right font-medium text-slate-800 dark:text-slate-100">{pedido.cidade}</dd>
          </div>
        </dl>

        <ul className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
          {pedido.itens.map((item) => (
            <li key={item.id} className="flex items-center justify-between gap-3 py-2 text-sm">
              <span className="min-w-0 truncate text-slate-700 dark:text-slate-300">
                {item.quantidade}× {item.nome}
              </span>
              <span className="shrink-0 font-medium tabular-nums text-slate-900 dark:text-white">
                {formatarPreco(item.preco * item.quantidade)}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-3 dark:border-slate-800">
          <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
            Total ({pedido.totalItens} {pedido.totalItens === 1 ? 'item' : 'itens'})
          </span>
          <span className="text-lg font-bold tabular-nums text-slate-900 dark:text-white">
            {formatarPreco(pedido.valorTotal)}
          </span>
        </div>

        <button
          type="button"
          onClick={novoPedido}
          className="mt-5 w-full rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
        >
          Novo pedido
        </button>
      </section>
    )
  }

  return (
    <section
      aria-labelledby="titulo-checkout"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <h2 id="titulo-checkout" className="text-lg font-semibold text-slate-900 dark:text-white">
        Checkout
      </h2>
      <p className="mt-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        Três campos, validação no envio e nenhuma biblioteca de formulário.
      </p>

      <form noValidate onSubmit={enviar} className="mt-5 space-y-4">
        {DEFINICAO_CAMPOS.map((campo) => {
          const erro = erros[campo.nome]

          return (
            <div key={campo.nome}>
              <label
                htmlFor={`checkout-${campo.nome}`}
                className="block text-sm font-medium text-slate-700 dark:text-slate-200"
              >
                {campo.rotulo}
              </label>
              <input
                id={`checkout-${campo.nome}`}
                name={campo.nome}
                type={campo.tipo}
                value={campos[campo.nome]}
                onChange={alterarCampo}
                ref={(elemento) => {
                  refsCampos.current[campo.nome] = elemento
                }}
                placeholder={campo.placeholder}
                autoComplete={campo.autoComplete}
                aria-invalid={Boolean(erro)}
                aria-describedby={erro ? `erro-${campo.nome}` : undefined}
                className={clsx(
                  'mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:ring-2 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500',
                  erro
                    ? 'border-red-500 focus:border-red-500 focus:ring-red-200 dark:border-red-500 dark:focus:ring-red-500/30'
                    : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-200 dark:border-slate-700 dark:focus:border-indigo-400 dark:focus:ring-indigo-500/30',
                )}
              />
              {erro && (
                <p id={`erro-${campo.nome}`} role="alert" className="mt-1.5 text-sm text-red-600 dark:text-red-400">
                  {erro}
                </p>
              )}
            </div>
          )
        })}

        <div className="rounded-xl bg-slate-50 p-4 text-sm dark:bg-slate-950/60">
          <div className="flex items-center justify-between gap-3">
            <span className="text-slate-600 dark:text-slate-300">Itens</span>
            <span className="font-semibold tabular-nums text-slate-900 dark:text-white">{totalItens}</span>
          </div>
          <div className="mt-1.5 flex items-center justify-between gap-3">
            <span className="text-slate-600 dark:text-slate-300">Total</span>
            <span className="text-base font-bold tabular-nums text-slate-900 dark:text-white">
              {formatarPreco(valorTotal)}
            </span>
          </div>
        </div>

        <button
          type="submit"
          disabled={carrinhoVazio}
          className="w-full rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:focus-visible:ring-offset-slate-900"
        >
          Finalizar pedido
        </button>

        <p className="text-center text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          {carrinhoVazio
            ? 'Adicione pelo menos um produto ao carrinho para finalizar o pedido.'
            : 'Os três campos são obrigatórios e a validação acontece no envio.'}
        </p>
      </form>
    </section>
  )
}
