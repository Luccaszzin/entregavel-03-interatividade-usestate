// Catálogo fictício da loja usada no carrinho.
// Cada produto é um objeto "plano": o App acrescenta apenas `quantidade` ao entrar no carrinho.
const produtos = [
  {
    id: 'teclado-mecanico',
    nome: 'Teclado Mecânico Compacto',
    preco: 349.9,
    categoria: 'Periféricos',
    emoji: '⌨️',
    descricao: 'Layout 65%, switches táteis e cabo USB-C removível para o dia a dia.',
  },
  {
    id: 'mouse-ergonomico',
    nome: 'Mouse Sem Fio Ergonômico',
    preco: 189.9,
    categoria: 'Periféricos',
    emoji: '🖱️',
    descricao: 'Formato vertical, conexão 2.4 GHz e bateria para até seis meses de uso.',
  },
  {
    id: 'monitor-ultrawide',
    nome: 'Monitor Ultrawide 29"',
    preco: 1749,
    categoria: 'Setup',
    emoji: '🖥️',
    descricao: 'Painel IPS com 2560 × 1080 e suporte a dois notebooks ao mesmo tempo.',
  },
  {
    id: 'headset-anc',
    nome: 'Headset com Cancelamento de Ruído',
    preco: 429,
    categoria: 'Áudio',
    emoji: '🎧',
    descricao: 'Cancelamento ativo, microfone com braço articulado e conexão USB-C.',
  },
  {
    id: 'caneca-codigo',
    nome: 'Caneca "Café & Código"',
    preco: 39.9,
    categoria: 'Casa',
    emoji: '☕',
    descricao: 'Porcelana de 350 ml que aguenta café forte e revisão de código longa.',
  },
  {
    id: 'cadeira-ergonomica',
    nome: 'Cadeira Ergonômica',
    preco: 1290,
    categoria: 'Setup',
    emoji: '🪑',
    descricao: 'Apoio lombar ajustável, encosto em tela e pistão a gás de classe 4.',
  },
]

export default produtos
