function Pessoa(nome, sobrenome){
  this.nome = nome
  this.sobrenome = sobrenome

  this.falar = function(){
    return `Olá, meu nome é ${this.nome} ${this.sobrenome}`
  }
}

const p1 = new Pessoa('Rodrigo', 'Araujo')
console.log(p1.nome, p1.sobrenome)
console.log(p1.falar())

const p2 = new Pessoa('Ana', 'Clara')
console.log(p2.nome, p2.sobrenome)
console.log(p2.falar())