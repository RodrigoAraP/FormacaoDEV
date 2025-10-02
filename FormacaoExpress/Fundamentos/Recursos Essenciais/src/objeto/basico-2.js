const id = 1
const nome = "Maria Julia"
const email = "maria.julia@gmail.com"
const ativo = true

function alterarUsuario(){
  console.log("Alterando o usuário...")
}

const usuario = { id, nome, email, ativo, alterarUsuario }

console.log(usuario)
usuario.alterarUsuario()