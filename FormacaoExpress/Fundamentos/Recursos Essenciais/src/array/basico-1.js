const numero = Object.freeze([1, 2, 3])

console.log(numero)
console.log(numero[0])
console.log(numero[2])

numero[0] = 10

console.log(numero)
console.log(numero.length)

console.log(numero[numero.length - 1])