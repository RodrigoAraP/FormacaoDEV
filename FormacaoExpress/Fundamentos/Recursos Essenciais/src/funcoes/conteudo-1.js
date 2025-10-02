function externo(){
  
  function interno(){
    console.log("interno")
  }

  interno()

  console.log("externo")
}

externo()