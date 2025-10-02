function promessa() {
  return new Promise((atender, rejeitar) => {
    if (Math.random() > 0.5) {
      atender("Valor da promise")
    } else {
      rejeitar("Erro na promise")
    }
  })
}

promessa()
  .then((resp) => console.log(resp + ' - THEN'))
  .catch((resp) => console.log(resp + ' - CATCH'))