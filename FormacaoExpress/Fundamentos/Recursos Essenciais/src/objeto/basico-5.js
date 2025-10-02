const calculadora = {
  resultado: 0,
  somar(a) {
    this.resultado += a
    return this
  },
  multiplicar(a) {
    this.resultado *= a
    return this
  },
  elevarAoQuadrado() {
    this.resultado = this.resultado * this.resultado
    return this
  },
  zerar() {
    this.resultado = 0
    return this
  }
}

const r = calculadora.somar(3).multiplicar(7).somar(15).resultado
console.log(r)

const raio = 10
const area = calculadora.zerar().somar(raio).elevarAoQuadrado().multiplicar(Math.PI).resultado 
console.log(area)