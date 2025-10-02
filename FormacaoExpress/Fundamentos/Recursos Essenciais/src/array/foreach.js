const aprovados = [
  'Ana',
  'Bia',
  'Carlos',
  'Daniel',
  'Rafael',
  'Gustavo',
  'Lucas',
  'João',
]

function exibirElemento(nome, indice){
  console.log(`Aprovado ${indice + 1}: ${nome}`)
}

aprovados.forEach(exibirElemento)

aprovados.forEach(nome => console.log(nome))
