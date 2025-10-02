function  principal(){
  console.log("[Inicio] Funcao Principal")
  secundario()
  console.log("[Final] Funcao Principal")
}

function  secundario(){
  console.log("[Inicio] Funcao Secundaria")
  terciaria()
  console.log("[Final] Funcao Secundaria")
}

function  terciaria(){
  console.log("[Inicio] Funcao Terciaria")
  ultima()
  console.log("[Final] Funcao Terciaria")
}

function  ultima(){
  console.log("[Inicio] Funcao Ultima")
  console.log("[Final] Funcao Ultima")
}

principal()