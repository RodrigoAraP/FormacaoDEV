function saudarDepoisDe(seg = 2){
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Bom dia")
    }, seg * 1000)
  })
}

saudarDepoisDe(5).then((resp) => console.log(resp + '!!!'))
console.log('fim')
