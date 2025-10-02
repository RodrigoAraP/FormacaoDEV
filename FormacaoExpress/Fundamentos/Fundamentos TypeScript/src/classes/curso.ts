import { Aula } from "./aula";

export class Curso {
  constructor(
    public nome: string,
    public autor: string,
    readonly descricao: string = '',
    readonly aulas: Aula[] = [],
  ) { }
  
  get duracaoTotal(): number {
    const duracoes = this.aulas.map(aula => aula.duracao)
    let total = 0
    for (let duracao of duracoes) {
      total += duracao
    }
    return total
  }
}