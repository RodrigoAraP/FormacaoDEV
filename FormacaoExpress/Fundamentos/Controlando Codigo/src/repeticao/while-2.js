let nota = 0

while (nota <= 9.99) {
  console.log(`Nota: ${nota}`)
  nota = (Math.random() * 10).toFixed(2)
}

console.log(`Nota final: ${nota}`)
console.log('Fim!')