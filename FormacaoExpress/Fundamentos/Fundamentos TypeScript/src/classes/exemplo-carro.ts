import { Carro } from "./carro";

let civic = new Carro()
civic.marca = 'Honda'

civic.acelerar()
civic.acelerar()
civic.acelerar()

civic.velocidade = 300 

console.log(civic)
console.log(civic.velocidade)