import Pagina from "@/components/template/Pagina";
import { useEffect, useState } from "react";

export default function () {
  const [url, setIUrl] = useState()

  useEffect(() => {
    fetch('https://dog.ceo/api/breeds/image/random')
      .then(resp => resp.json())
      .then(obj => setIUrl(obj.message))
  }, [])

  return (
    <Pagina titulo="Requisição API" subtitulo="Requerindo dados">
      <img className="max-w-sm" src={url}></img>
    </Pagina>
  )
}  