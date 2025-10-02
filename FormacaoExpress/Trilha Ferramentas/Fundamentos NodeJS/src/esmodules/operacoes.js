const PI = 3.1415;

function somar(a, b) {
  return a + b;
}

function subtrair(a, b) {
  return a - b;
}

function areaCirculo(raio) {
  return Math.pow(raio, 2) * PI;
}

export default { somar, subtrair, areaCirculo };