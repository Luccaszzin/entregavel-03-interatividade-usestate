# Entregável 03 · Interatividade e useState

> Trilha React — Desenvolvimento de Interfaces Dinâmicas e Reativas (FRONTEND FAIXAS AZUIS)  
> Entregável 3 · Semana 10 · carrinho de compras com estado imutável + checkout validado

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.4.21-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.19-06B6D4?logo=tailwindcss&logoColor=white)
![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-4f46e5)

## Sobre o projeto

Este entregável é uma aplicação de compras em página única, construída para colocar o `useState` no centro da
aula. O usuário recebe um catálogo de seis produtos, monta um carrinho e fecha um pedido preenchendo nome, e-mail e
cidade. Não há backend: todo o estado mora no navegador e é recalculado a cada render.

A ideia é mostrar, com um caso realista, a diferença entre **estado** (o que muda com a interação) e **valor derivado**
(o que pode ser calculado a partir do estado). O carrinho guarda apenas a lista de itens; o total de itens e o valor
total nunca são guardados — eles são lidos de `itens` e recalculados com `useMemo`.

### O que o app faz

- **Contador guiado** com `-1`, `+1` e `Zerar`, sem permitir valores negativos, acompanhado de um texto sobre o ciclo
  de re-renderização.
- **Catálogo de produtos** em cards com emoji, categoria, descrição e preço formatado em BRL.
- **Adicionar ao carrinho** com atualização imutável: produto existente tem a quantidade incrementada, produto novo é
  anexado a um **novo** array.
- **Feedback visual de 1,2 s**: o botão "Adicionar" vira "Adicionado ✓" com fundo verde, controlado por um
  `setTimeout` cancelado no cleanup do `useEffect`.
- **Carrinho responsivo** com subtotal por item, total geral em destaque, botões `-`/`+`, remoção individual, "Limpar
  carrinho" e estado vazio com CTA para o catálogo.
- **Checkout validado** sem biblioteca: nome vazio ou com menos de 3 caracteres, e-mail sem `@`/`.` e cidade vazia
  geram borda vermelha e mensagem com `role="alert"`. O erro do campo desaparece assim que ele é corrigido.
- **Tela de sucesso** com resumo do pedido e botão "Novo pedido".

## Como rodar localmente

```bash
# 1. instalar as dependências
npm install

# 2. rodar em desenvolvimento (http://localhost:5173)
npm run dev

# 3. gerar a versão de produção
npm run build

# 4. pré-visualizar a versão de produção
npm run preview
```

Requisitos: Node.js 18+ e npm. O projeto foi feito com React 18.3.1, Vite 5.4.21 e Tailwind CSS 3.4.19 — as versões
estão fixadas no `package.json`, sem intervalos (`^`).

## Estrutura de pastas

```txt
03-interatividade-usestate/
├── public/
│   └── favicon.svg              # "R" indigo, SVG inline
├── src/
│   ├── components/
│   │   ├── Badge.jsx            # pílula com contagem (reutilizável)
│   │   ├── Carrinho.jsx         # lista de itens, quantidades, total, estado vazio
│   │   ├── CheckoutForm.jsx     # formulário, validação e tela de sucesso
│   │   ├── Contador.jsx         # exercício guiado do ciclo de render
│   │   ├── Footer.jsx           # assinatura e stack
│   │   ├── Header.jsx           # marca, etiqueta e carrinho com badge
│   │   └── ProdutoCard.jsx      # card do produto + feedback de adição
│   ├── data/
│   │   └── produtos.js          # 6 produtos { id, nome, preco, categoria, emoji, descricao }
│   ├── lib/
│   │   └── formatarPreco.js     # Intl.NumberFormat('pt-BR', { currency: 'BRL' })
│   ├── App.jsx                  # estado do carrinho e composição da página
│   ├── index.css                # diretivas do Tailwind
│   └── main.jsx                 # createRoot + StrictMode
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## Componentes e props

| Componente     | Props                                                                                         | Responsabilidade                                                                 |
| -------------- | --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `App`          | —                                                                                             | Dona de `itens`; expõe as quatro ações do carrinho e deriva os totais.            |
| `Header`       | `totalItens`                                                                                  | Marca "Trilha React", etiqueta do entregável e atalho para o carrinho com badge.  |
| `Footer`       | —                                                                                             | Assinatura do aluno, stack e link do GitHub.                                      |
| `Contador`     | —                                                                                             | Estado local `contador`, botões `-1`/`+1`/`Zerar` e explicação do re-render.     |
| `ProdutoCard`  | `produto`, `onAdicionar`                                                                      | Card do catálogo e feedback temporário "Adicionado ✓".                            |
| `Carrinho`     | `itens`, `totalItens`, `valorTotal`, `onAlterarQuantidade`, `onRemover`, `onLimpar`           | Lista responsiva, subtotais, total geral, estado vazio e CTA.                     |
| `CheckoutForm` | `itens`, `totalItens`, `valorTotal`, `onConcluirPedido`                                       | Formulário controlado, validação no submit, erros por campo e resumo do pedido.   |
| `Badge`        | `valor`, `rotulo`, `className`                                                                | Contagem em pílula, com texto acessível para leitores de tela.                    |

## Fluxo de estado

O `App` é o único dono do carrinho. Os dados descem por props; as intenções do usuário sobem por callbacks.

```txt
                        ┌──────────────────────────────────┐
                        │              App                 │
                        │  const [itens, setItens]         │
                        │  totalItens · valorTotal         │
                        │  (derivados com useMemo)         │
                        └────────────────┬─────────────────┘
                                         │
             ┌───────────────┬───────────┴───────────┬──────────────────┐
             ▼               ▼                       ▼                  ▼
          Header        ProdutoCard             Carrinho          CheckoutForm
        totalItens      produto                 itens             itens
                        onAdicionar             totalItens        totalItens
                                                valorTotal        valorTotal
                                                onAlterar…        onConcluirPedido
                                                onRemover
                                                onLimpar
```

E os eventos que sobem:

```txt
ProdutoCard   ── onAdicionar(produto) ──────────────▶  App.adicionarAoCarrinho
Carrinho      ── onAlterarQuantidade(id, delta) ────▶  App.alterarQuantidade
Carrinho      ── onRemover(id) ────────────────────▶  App.removerDoCarrinho
Carrinho      ── onLimpar() ────────────────────────▶  App.limparCarrinho
CheckoutForm  ── onConcluirPedido() ────────────────▶  App.limparCarrinho
```

Repare que nenhum filho altera `itens` diretamente: ele apenas chama a função que o `App` entregou. É isso que mantém
uma única fonte da verdade — o carrinho, o badge do header e o resumo do checkout nunca discordam entre si.

## Estados e responsabilidades

| Estado          | Onde vive      | Valor inicial          | Quem escreve                                                   | Para que serve                                        |
| --------------- | -------------- | ---------------------- | -------------------------------------------------------------- | ----------------------------------------------------- |
| `itens`         | `App`          | `[]`                   | `adicionarAoCarrinho`, `alterarQuantidade`, `removerDoCarrinho`, `limparCarrinho` | Fonte única do carrinho: produto + quantidade.        |
| `totalItens`    | `App`          | derivado               | ninguém — `useMemo` sobre `itens`                              | Badge do header, contagens e resumo.                  |
| `valorTotal`    | `App`          | derivado               | ninguém — `useMemo` sobre `itens`                              | Total geral, resumo do checkout e pedido.             |
| `contador`      | `Contador`     | `0`                    | `setContador`                                                  | Exercício guiado do ciclo de render.                  |
| `sinalDeAdicao` | `ProdutoCard`  | `0`                    | `setSinalDeAdicao`                                             | Liga o feedback "Adicionado ✓" por 1,2 s.             |
| `campos`        | `CheckoutForm` | `{ nome, email, cidade }` | `alterarCampo`                                              | Valores controlados do formulário.                    |
| `erros`         | `CheckoutForm` | `{}`                   | `enviar` (validação) e `alterarCampo` (limpeza)                | Mensagem de erro por campo.                           |
| `pedido`        | `CheckoutForm` | `null`                 | `enviar` (cria a foto) e `novoPedido` (descarta)               | Resumo congelado do pedido depois do sucesso.         |

## Como o `useState` funciona

`useState` devolve um par: o **valor atual** e uma **função atualizadora**. A desestruturação é só uma convenção de
nomes — o primeiro item é o estado do render atual, o segundo é a função que pede ao React um novo render com outro
valor.

```jsx
const [contador, setContador] = useState(0)
```

Chamar `setContador(1)` não muda a variável `contador` na hora: ela é uma `const` e continua valendo o valor do render
corrente. O que acontece é um pedido de novo render; na próxima execução do componente, `useState` devolve o valor
atualizado. Por isso o texto do contador fala em "foto do estado": a tela é sempre o resultado do último render.

### Atualização funcional (`prev =>`)

O atualizador aceita um valor ou uma função que recebe o estado anterior e devolve o próximo:

```jsx
setContador((prev) => prev + 1)
```

A forma funcional importa quando várias atualizações acontecem antes do próximo render. Um exemplo clássico:

```jsx
// ❌ as três leituras enxergam o mesmo `contador` do render atual
setContador(contador + 1)
setContador(contador + 1)
setContador(contador + 1)
// resultado: contador + 1

// ✅ cada atualização parte do resultado da anterior
setContador((prev) => prev + 1)
setContador((prev) => prev + 1)
setContador((prev) => prev + 1)
// resultado: contador + 3
```

No projeto, todas as alterações do carrinho usam a forma funcional (`setItens((prev) => ...)`). Isso protege o
carrinho em cliques rápidos e deixa claro que o próximo estado depende do anterior — e não de uma variável capturada
no closure do render.

### Por que o total não é estado

Guardar `valorTotal` em um `useState` separado criaria duas verdades: bastaria esquecer de atualizar uma delas para o
total divergir dos itens. Como o total é uma função pura de `itens`, ele é derivado com `useMemo`, que evita recalcular
o `reduce` em renders causados por outro estado (como o contador).

### O cleanup do `setTimeout`

O feedback do botão precisa durar 1,2 s e depois sumir. Quem agenda isso é um `useEffect` que depende de
`sinalDeAdicao`:

```jsx
useEffect(() => {
  if (sinalDeAdicao === 0) return undefined

  const timer = setTimeout(() => setSinalDeAdicao(0), 1200)

  return () => clearTimeout(timer)
}, [sinalDeAdicao])
```

O retorno do efeito é a função de limpeza. O React a executa antes de o efeito rodar de novo e quando o componente
desmonta. Sem esse `clearTimeout`, um clique seguido de desmontagem (ou de outro clique) deixaria um timer pendente
tentando atualizar estado de um componente que já não está na tela — o clássico vazamento de memória, que no React
aparece como aviso de "state update on an unmounted component". Com o cleanup, cada timer tem dono e prazo.

O contador `sinalDeAdicao` (em vez de um booleano) faz o timer ser reiniciado mesmo quando o usuário clica de novo com
o feedback ainda aceso: cada clique gera um valor novo, o efeito roda outra vez e o timer anterior é cancelado.

## Decisões de interface e acessibilidade

- Layout mobile-first com `max-w-6xl mx-auto px-4 sm:px-6 lg:px-8`; no celular o carrinho vira uma pilha de blocos e,
  a partir de `sm`, alinha quantidade, subtotal e remoção na mesma linha.
- Campos com `aria-invalid` e `aria-describedby` apontando para a mensagem; a mensagem usa `role="alert"` e o foco vai
  para o primeiro campo inválido no envio.
- O botão de adicionar anuncia a mudança por uma região `aria-live="polite"` (o "Adicionado ✓" visual não depende só
  de cor).
- "Limpar carrinho" limpa direto, sem `confirm()`: a ação é reversível na prática (basta adicionar de novo) e o
  enunciado pediu para evitar diálogo nativo.
- O botão "Finalizar pedido" fica `disabled` com `disabled:opacity-50` enquanto o carrinho está vazio, com uma linha
  de texto explicando o motivo.
- Tema escuro automático via `darkMode: 'media'` — sem dependência de fonte ou imagem externa, apenas sistema e emoji.

## Parte 4 — Para Pensar

**Por que não devemos mutar o estado diretamente (por exemplo, `carrinho.push(item)`) e qual a importância do spread
operator (`[...carrinho, item]`) no React?**

O React não sabe o que mudou dentro de um objeto: depois de chamar um setter, ele compara a referência nova com a
anterior usando `Object.is`. Se as duas forem o mesmo array, o React conclui que nada mudou e pode descartar o render.
É exatamente o que acontece no código abaixo, que parece correto porque o item entra na lista, mas não atualiza a
tela:

```jsx
// ❌ bug clássico: mutação + setter com a mesma referência
function adicionarErrado(produto) {
  itens.push({ ...produto, quantidade: 1 }) // muda o array que já é estado
  setItens(itens)                           // Object.is(itens, itens) === true
}
```

Como `itens` continua sendo o mesmo array, o React não marca o componente para re-renderizar. O pior é que o dado
"fantasma" já está na memória: um render posterior causado por outro estado (o contador, por exemplo) mostra o item de
repente, e o bug vira uma inconsistência intermitente difícil de reproduzir. Mutar também quebra contratos que
dependem de comparação por identidade: as dependências de `useMemo` e `useEffect`, o `React.memo` e qualquer
`shouldComponentUpdate` não detectam a mudança, porque a referência não mudou; o total derivado pode ficar velho; e
ferramentas como o time-travel do DevTools, que guardam snapshots de cada estado, passam a mostrar todos os snapshots
apontando para o mesmo array mutado — não existe mais histórico para voltar. Em modo estrito e em recursos
concorrentes, o React pode executar um render mais de uma vez ou descartá-lo, e um efeito colateral como `push` acaba
duplicando itens. Nenhum desses problemas aparece como erro de compilação; todos aparecem como comportamento estranho
em produção, o que é bem pior.

O spread resolve o problema criando uma referência nova sem descartar os dados antigos: `[...carrinho, item]` produz um
array diferente com os mesmos elementos mais o novo, e `carrinho.map(...)` produz outro array com os itens alterados.
Como a referência muda, `Object.is` detecta a diferença, o React re-renderiza e todos os cálculos derivados são
refeitos. A atualização fica previsível (o próximo estado é uma função explícita do anterior), reversível (guardar o
estado antigo é trivial) e testável (a função de atualização é pura). É por isso que o `App` deste projeto só usa
`prev => [...prev, novo]`, `prev.map(...)` e `prev.filter(...)`, sempre com a forma funcional do setter.

O spread também é **raso**: ele copia a referência de cada elemento, então alterar um objeto aninhado exige espalhar
em cada nível, como em `setUsuario((prev) => ({ ...prev, endereco: { ...prev.endereco, cidade: 'Fortaleza' } }))` —
copiar só o primeiro nível deixaria `endereco` compartilhado com o estado anterior. Vale a distinção final: mutação
não é proibida em toda parte, só no estado do React. É normal mutar um objeto guardado
em `useRef` (o `current` existe justamente para valores que não devem causar render), acumular resultados em uma
variável local dentro de um `reduce` ou de um evento, e alterar uma cópia recém-criada antes de devolvê-la. O que não
pode é mutar o valor que o React considera estado: ele é tratado como imutável, como uma foto de um instante. O
spread é a forma barata de tirar a próxima foto preservando as anteriores, e essa disciplina é o que faz `useMemo`,
`React.memo` e as dependências de `useEffect` funcionarem como esperado.

## Checklist do enunciado

- [x] Aplicação interativa com estado, sem backend, em página única.
- [x] Carrinho de compras com adicionar, remover, alterar quantidade e limpar.
- [x] Estado sempre atualizado com imutabilidade: forma funcional (`prev =>`), `map`, `filter` e spread — nunca
      `push`.
- [x] Total de itens e valor total derivados com `useMemo`, fora do estado.
- [x] Contador com `useState(0)`, botões `-1`, `+1` e `Zerar`, sem permitir negativo.
- [x] Texto do contador explicando que cada clique dispara um novo render.
- [x] Feedback "Adicionado ✓" por 1,2 s com `setTimeout` e cleanup no `useEffect`.
- [x] Carrinho responsivo (tabela no desktop, cards no mobile) com subtotal por item e total em destaque.
- [x] Estado vazio "Seu carrinho está vazio" com CTA para adicionar produtos.
- [x] Botão "Limpar carrinho" sem `confirm()` nativo.
- [x] Checkout com campos `nome`, `email` e `cidade`.
- [x] Validação no `onSubmit`, sem biblioteca: nome vazio/curto, e-mail sem `@`/`.` e cidade vazia.
- [x] Erros em objeto `erros`, borda `border-red-500` e mensagem com `role="alert"`.
- [x] Erro do campo limpo assim que o valor é corrigido.
- [x] Submit válido exibe tela de sucesso com resumo do pedido e botão "Novo pedido".
- [x] Botão de submit desabilitado com carrinho vazio, usando `disabled:opacity-50` e texto explicativo.
- [x] Header com marca, ícone de carrinho e badge com a quantidade total.
- [x] Tailwind CSS v3 (`tailwind.config.js` com `content`), textos em pt-BR.
- [x] README com fluxo de estado, tabela de estados, explicação de `useState` e reflexão da Parte 4.
- [x] Build de produção configurado com `vite build` (sem variáveis de ambiente obrigatórias).

## Trilha de entregáveis

| Entregável                              | Repositório                                                              |
| --------------------------------------- | ------------------------------------------------------------------------ |
| 01 · Fundamentos de React               | https://github.com/Luccaszzin/entregavel-01-fundamentos-react            |
| 02 · Design System com Tailwind         | https://github.com/Luccaszzin/entregavel-02-design-system-tailwind       |
| 03 · Interatividade e useState          | https://github.com/Luccaszzin/entregavel-03-interatividade-usestate      |
| 04 · Lifting State Up e useEffect       | https://github.com/Luccaszzin/entregavel-04-lifting-state-useeffect      |
| 05 · React Router e SPA                 | https://github.com/Luccaszzin/entregavel-05-react-router-spa             |
| 06 · Consumo de API Pública             | https://github.com/Luccaszzin/entregavel-06-consumo-api-publica          |
| 07 e 08 · Projeto Final                 | https://github.com/Luccaszzin/projeto-final-pokedex                      |

Deploy do projeto final: https://luccaszzin.github.io/projeto-final-pokedex/

## Licença

MIT — projeto acadêmico, sem fins comerciais. Autor: Lucas
([@Luccaszzin](https://github.com/Luccaszzin)).
