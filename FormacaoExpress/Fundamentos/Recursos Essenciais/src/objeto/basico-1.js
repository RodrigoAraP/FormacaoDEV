// Objetos Literal => Chave: "Valor"
const usuario = {
  id: 1,
  nome: 'Rodrigo Araújo',
  email: 'rodrigo.araujo@gmail.com',
  senha: 'Rodrigo123',
  ativo: true,
  produto: [12, 46, 962, 123],
  endereco: {
    rua: 'Rua Abdenago Lisboa',
    numero: 50,
    complemento: 'Apto 50',
    bairro: 'Heliopolis',
    cidade: 'Belo Horizonte',
    estado: 'MG'
  }
}

console.log(usuario.id)

usuario.nome = 'Rodrigo Araújo Passos'

console.log(usuario.nome)
console.log(usuario ['email'])