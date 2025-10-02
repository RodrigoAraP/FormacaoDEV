const raios = [3, 7, 11]

const aoQuadrado = n => n * n
const multiplicarPorPI = n => n * Math.PI

const area = raios.map(aoQuadrado).map(multiplicarPorPI)

console.log(raios, area)

