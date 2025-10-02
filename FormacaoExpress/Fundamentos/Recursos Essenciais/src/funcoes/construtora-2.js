function Contador(valorInicial = 0) {
  this.numero = valorInicial

  this.incrementar = function() {
    this.numero++
  }

  this.decrementar = function() {
    this.numero--
  }
}

const contador = new Contador(1000)
console.log(contador.numero)

contador.incrementar()
contador.incrementar()
contador.incrementar()
console.log(contador.numero)

contador.decrementar()
contador.decrementar()
console.log(contador.numero)

const contador2 = new Contador(2000)

console.log(contador2.numero)
console.log(contador.numero)