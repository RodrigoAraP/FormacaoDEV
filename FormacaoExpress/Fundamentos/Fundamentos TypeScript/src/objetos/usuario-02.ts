import { StausUsuario } from "./status-usuario"
import { Usuario } from "./usuario"


let usuarioLogado: Usuario = {
  id: 1,
  nome: 'Rodrigo Araujo Passos',
  email: 'rodrigo.araujo@gmail.com',
  status: StausUsuario.ATIVO
}

console.log(usuarioLogado.nome)
console.log(usuarioLogado.email)