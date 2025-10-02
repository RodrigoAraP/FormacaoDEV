const produto = Object.freeze({
  id: 3,
  nome: 'Caneta',
  preco: 2.5,
  categoria: 'Papelaria'
})

produto.valor = 2.2
produto.ativo = true

console.log(produto)