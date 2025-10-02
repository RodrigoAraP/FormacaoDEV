function somar(a,b){
  return function(b){
    return a + b
  }  
}

const somarCom4 = somar(4)
const somarComMil = somar(1000)

console.log(somarCom4(5))
console.log(somarCom4(10))
console.log(somarComMil(5))
console.log(somarComMil(10))

console.log(somar(4)(5))
console.log(somar(4)(10))