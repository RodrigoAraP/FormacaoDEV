const calculadora = {
  somar(a,b) {
    return a + b
  },
  subtrair: function(a,b) {
    return a - b
  },
  multiplicar: (a,b) => a * b,
}

console.log(calculadora.somar(3, 4))
console.log(calculadora.subtrair(3, 4))
console.log(calculadora.multiplicar(3, 4))