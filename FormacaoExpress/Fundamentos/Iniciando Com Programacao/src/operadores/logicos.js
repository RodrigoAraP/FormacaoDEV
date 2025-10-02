let trabalhoTerca = true;
let trabalhoQuinta = true;

// operador E (&&) - ambas as condições devem ser verdadeiras
let comprarTV50 = trabalhoTerca && trabalhoQuinta; 
console.log("Vou comprar a TV de 50 polegadas?", comprarTV50);

// operador OU (||) - pelo menos uma condição deve ser verdadeira
let comprarSorvete = trabalhoTerca || trabalhoQuinta;
console.log("Vou comprar sorvete?", comprarSorvete);

// operador XOR (ou exclusivo) - apenas uma condição deve ser verdadeira
let comprarTV32 = trabalhoTerca != trabalhoQuinta;
console.log("Vou comprar a TV de 32 polegadas?", comprarTV32);

// operador NOT (!)
let economizarDinheiro = !comprarSorvete;
console.log("Vou economizar dinheiro?", economizarDinheiro);