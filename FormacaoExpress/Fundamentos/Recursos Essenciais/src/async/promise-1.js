
function promessa(){
  return new Promise((resolve)=> {
    resolve("Valor da promise")
  })
}

promessa().then(resp => console.log(resp))
console.log("fim")