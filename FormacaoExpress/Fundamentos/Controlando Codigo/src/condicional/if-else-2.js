const nota = (Math.random() * 10).toFixed(2)

if (nota >= 9) {
  console.log('Quadro de Honra!')
} else if (nota >= 7) {
  console.log('Aprovado!')
} else if (nota >= 5) {
  console.log('Recuperação!')
} else {
  console.log('Reprovado!')
}

console.log(`Nota: ${nota}`)