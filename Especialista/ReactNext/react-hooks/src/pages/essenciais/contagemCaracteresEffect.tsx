import Display from "@/components/template/Display";
import Pagina from "@/components/template/Pagina";
import { useEffect, useState } from "react";

export default function () {
  const qtdCaracteres = 400
  const [caracteresRestantes, setCaracteresRestantes] = useState(qtdCaracteres)
  const [texto, setTexto] = useState('')

  useEffect(() => {
    let timer = setTimeout(() => {
      let aux = qtdCaracteres - texto.length
      setCaracteresRestantes(aux)
      console.log('Atualizando')
    }, 1000)
    return () => clearTimeout(timer)
  }, [texto])

  return (
    <Pagina titulo="Contador de Caracteres" subtitulo="Entendendo as funções de limpeza">
      <Display texto={'Digite o texto'} textoComplementar={`${caracteresRestantes} caracteres restantes`} />
      <textarea
        value={texto}
        onInput={(e) => { setTexto(e.currentTarget.value) }}
        className={`border border-zinc-700 rounded bg-zinc-700 
          text-white text-2xl w-3/5 h-72 p-5`}
      />
    </Pagina>
  )
}