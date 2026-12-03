// Um único formatador é criado e reaproveitado: `Intl.NumberFormat` é relativamente caro
// de instanciar e o resultado não muda entre renders.
const formatadorBRL = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

// 1290 -> "R$ 1.290,00"
export default function formatarPreco(valor) {
  const numero = Number(valor)
  return formatadorBRL.format(Number.isFinite(numero) ? numero : 0)
}
