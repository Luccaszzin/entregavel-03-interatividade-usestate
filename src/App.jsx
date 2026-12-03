import { useMemo, useState } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Contador from './components/Contador.jsx'
import ProdutoCard from './components/ProdutoCard.jsx'
import Carrinho from './components/Carrinho.jsx'
import CheckoutForm from './components/CheckoutForm.jsx'
import produtos from './data/produtos.js'

export default function App() {
  // Fonte única da verdade do carrinho: cada item é o produto + `quantidade`.
  const [itens, setItens] = useState([])

  function adicionarAoCarrinho(produto) {
    setItens((prev) => {
      const jaExiste = prev.some((item) => item.id === produto.id)

      if (!jaExiste) {
        // Spread cria um array novo; o anterior permanece intacto.
        return [...prev, { ...produto, quantidade: 1 }]
      }

      return prev.map((item) =>
        item.id === produto.id ? { ...item, quantidade: item.quantidade + 1 } : item,
      )
    })
  }

  function removerDoCarrinho(id) {
    setItens((prev) => prev.filter((item) => item.id !== id))
  }

  function alterarQuantidade(id, delta) {
    setItens((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantidade: item.quantidade + delta } : item))
        .filter((item) => item.quantidade > 0),
    )
  }

  function limparCarrinho() {
    setItens([])
  }

  // Totais derivados: nunca entram no estado, são recalculados a partir de `itens`.
  const totalItens = useMemo(
    () => itens.reduce((total, item) => total + item.quantidade, 0),
    [itens],
  )

  const valorTotal = useMemo(
    () => itens.reduce((total, item) => total + item.preco * item.quantidade, 0),
    [itens],
  )

  return (
    <div id="topo" className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-200">
      <Header totalItens={totalItens} />

      <main className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <section className="pt-10 sm:pt-14">
          <p className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-700 ring-1 ring-inset ring-indigo-100 dark:bg-indigo-500/10 dark:text-indigo-300 dark:ring-indigo-500/30">
            Entregável 3 · Semana 10
          </p>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Interatividade com{' '}
            <span className="text-indigo-600 dark:text-indigo-400">useState</span>
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Um carrinho de compras que reage a cada clique: adicione produtos, ajuste quantidades e finalize o pedido
            em um checkout com validação. Todo o estado vive no{' '}
            <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[0.85em] text-indigo-700 dark:bg-slate-800 dark:text-indigo-300">
              App
            </code>{' '}
            e desce por props; os eventos sobem pelos callbacks.
          </p>
        </section>

        <div className="mt-10">
          <Contador />
        </div>

        <section id="produtos" className="mt-12 scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-violet-600 dark:text-violet-400">
                Catálogo
              </p>
              <h2 className="mt-1 text-xl font-semibold text-slate-900 dark:text-white">Produtos</h2>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              6 itens · dados estáticos em{' '}
              <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[0.85em] text-indigo-700 dark:bg-slate-800 dark:text-indigo-300">
                src/data/produtos.js
              </code>
            </p>
          </div>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {produtos.map((produto) => (
              <ProdutoCard key={produto.id} produto={produto} onAdicionar={adicionarAoCarrinho} />
            ))}
          </div>
        </section>

        <section className="mt-12">
          <div className="grid gap-6 lg:grid-cols-5">
            <div id="carrinho" className="scroll-mt-24 lg:col-span-3">
              <Carrinho
                itens={itens}
                totalItens={totalItens}
                valorTotal={valorTotal}
                onAlterarQuantidade={alterarQuantidade}
                onRemover={removerDoCarrinho}
                onLimpar={limparCarrinho}
              />
            </div>
            <div id="checkout" className="scroll-mt-24 lg:col-span-2">
              <CheckoutForm
                itens={itens}
                totalItens={totalItens}
                valorTotal={valorTotal}
                onConcluirPedido={limparCarrinho}
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
