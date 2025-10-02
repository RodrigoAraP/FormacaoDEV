// GET
fetch("ttps://www.youtube.com/watch?v=g3irjUTorRk&ab_channel=Pani007")
  .then((resp) =>  resp.text())
  .then((html) => html.split('<title>')[1])
  .then((html) => html.split('</title>')[0])
  .then(console.log)
  .catch(e => console.log("Erro: " + e))
