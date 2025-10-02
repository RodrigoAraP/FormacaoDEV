let nota

do {
  console.log(`Nota: ${nota}`)
  nota = (Math.random() * 10).toFixed(2)
} while (nota <= 9)

console.log(`Nota final: ${nota}`)
console.log('Fim!')