async function obterTituloPagina(url) {
  const resp = await fetch(url)
  const html = await resp.text()
  const titulo = html.split('<title>')[1].split('</title>')[0]
  return titulo
}

async function principal() {
  const url = "https://www.youtube.com/watch?v=g3irjUTorRk&ab_channel=Pani007"
  const titulo = await obterTituloPagina(url)
  console.log(titulo)  
}

principal()
