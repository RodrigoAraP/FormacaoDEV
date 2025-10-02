const usuario = Object.freeze({
  id: 1,
  nome: 'Rodrigo Araújo',
  email: 'rodrigo.araujo@gmail.com',
  admin: false
})

// Operador Spread
const usuarioNovo = Object.freeze({ ...usuario, admin: true })

console.log(usuario)
console.log(usuarioNovo)

const numeros = [1, 2, 3, 4, 5]
const numerosNovos = [...numeros, 6]

numeros[0] = 10
numerosNovos[0] = 20

console.log(numeros, numerosNovos)