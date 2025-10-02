const coisas = [ 'texto', 1, true, { a: 1 }, [1, 2, 3] ];

console.log(coisas.length)

// adicionar elementos
coisas.push('novo texto')
coisas.push(10)

coisas.unshift('primeiro')

// remover elementos
const removido = coisas.pop()

const removido2 = coisas.shift()

console.log(coisas)
console.log(removido)
console.log(removido2)
