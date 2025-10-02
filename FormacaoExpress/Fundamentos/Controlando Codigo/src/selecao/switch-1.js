const nota = +(Math.random() * 10).toFixed(2)

switch (Math.floor(nota)) {
  case 10:
    console.log('A+')
    break
  case 8:
    console.log('A')
    break
  case 7:
    console.log('B+')
    break
  case 5:
    console.log('B')
    break
  case 3:
    console.log('C')
    break
  case 2:
    console.log('E')
    break
  default:
    console.log('F')
    break
}

console.log(`Nota: ${nota}`)