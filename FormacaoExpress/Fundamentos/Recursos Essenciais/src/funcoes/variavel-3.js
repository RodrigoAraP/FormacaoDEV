let x = 3
let y = 7

function soma (numeroA, numeroB, funcao) {
    let resultado = numeroA +numeroB
    console.log(typeof funcao)
    if (funcao !== undefined && typeof funcao === 'function') {
        return funcao(resultado)
    }
    return resultado
  }

let dobro = function (num){
  return num * 2
}

let triplo = function (num){
  return num * 3
}

console.log(soma(y, x))
console.log(soma(x, y, dobro))
console.log(soma(x, y, "dobro"))
console.log(soma(x, y, triplo))