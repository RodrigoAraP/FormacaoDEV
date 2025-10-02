const MIN = -1000;
const MAX = 1000;

let somaPositivos = 0;
let positivos = 0;
let somaNegativos = 0;
let negativos = 0;

for(let i = MIN; i <= MAX; i++) {
  if (i > 0){
    somaPositivos += i
    positivos ++
  } else if (i < 0) {
    somaNegativos += i
    negativos ++
  }
}

console.log(`A soma dos números positivos entre ${MIN} e ${MAX} é: ${somaPositivos}`)
console.log(`A quantidade de números positivos entre ${MIN} e ${MAX} é: ${positivos}`)
console.log(`A soma dos números negativos entre ${MIN} e ${MAX} é: ${somaNegativos}`)
console.log(`A quantidade de números negativos entre ${MIN} e ${MAX} é: ${negativos}`)