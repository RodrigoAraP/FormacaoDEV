import { StausUsuario } from "./status-usuario";
import { Usuario } from "./usuario";

let novoUsuario: Partial<Usuario> = {
  nome: 'Maria Gonçalves',
  status: StausUsuario.ATIVO
}

console.log(novoUsuario.nome)
console.log(novoUsuario.email)