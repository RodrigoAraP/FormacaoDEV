import { ItemCarrinho } from "./item-carrinho";
import { Produto } from "./produto";

let catalogo: Produto[] = [
  { id: 1, nome: 'Computador Gamer', preco: 6000, marca: 'Gigabyte' },
  { id: 2, nome: 'Monitor Gamer', preco: 1200, marca: 'Acer' },
  { id: 3, nome: 'Teclado Gamer', preco: 500, marca: 'Logitech' },
  { id: 4, nome: 'Mouse Gamer', preco: 300, marca: 'Logitech' },
  { id: 5, nome: 'Headset Gamer', preco: 800, marca: 'Logitech' },
  { id: 6, nome: 'Alexa', preco: 500, marca: 'Amazon' },
  { id: 7, nome: 'Cadeira Gamer', preco: 1500, marca: 'Logitech' },
  { id: 8, nome: 'Mesa Gamer', preco: 2000, marca: 'Logitech' },
  { id: 9, nome: 'Console Gamer', preco: 3000, marca: 'Sony' },
  { id: 10, nome: 'Controle Gamer', preco: 500, marca: 'Sony' },
]

let precoTotal = 0
for (let produto of catalogo) {
  precoTotal += produto.preco
}

console.log(`O preço total do catalogo é: R$ ${precoTotal}`)

let carrinho: ItemCarrinho[] = [
  { produto: catalogo[0], quantidade: 1 },
  { produto: catalogo[1], quantidade: 2 },
  { produto: catalogo[2], quantidade: 1 },
  { produto: catalogo[3], quantidade: 1 },
  { produto: catalogo[4], quantidade: 1 },
  { produto: catalogo[6], quantidade: 1 },
  { produto: catalogo[9], quantidade: 2 },
]

const totalPorItem = carrinho.map(item => {
  return item.produto.preco * item.quantidade
})

let totalCarrinho = 0
for (let item of totalPorItem) {
  totalCarrinho += item
}
console.log(`O preço total do carrinho é: R$ ${totalCarrinho}`)