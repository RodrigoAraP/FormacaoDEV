import mongoose from 'mongoose';

const strConexao = 'mongodb://localhost:27017/mongoose-crud'

export async function conectar() {
  try {
    await mongoose.connect(strConexao)
    return mongoose.connection
  } catch (error) {
    console.error('Erro ao conectar ao MongoDB', error)
  }
}

export async function desconectar() {
  try {
    await mongoose.connection.close()
  } catch (error) {
    console.error('Erro ao desconectar do MongoDB', error)
  }
}