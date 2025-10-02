export class Carro {
  marca: string
  private _velocidadeAtual: number = 0

  get velocidade(): number {
    return this._velocidadeAtual
  }

  set velocidade(velocidade: number) {
    if (velocidade < 0 || velocidade > 220) return
    this._velocidadeAtual = velocidade
  }

  acelerar(): void {
    this._velocidadeAtual += 10
  }
}