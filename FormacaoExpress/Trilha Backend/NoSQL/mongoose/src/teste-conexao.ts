import { conectar, desconectar } from "../database/conexao.js";

async function teste(){
  await conectar()
  console.log('Conectado ao MongoDB')
  await desconectar()
  console.log('Desconectado do MongoDB')
}

teste()