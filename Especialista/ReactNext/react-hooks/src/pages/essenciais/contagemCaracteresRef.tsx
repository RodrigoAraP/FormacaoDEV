import Display from "@/components/template/Display";
import Pagina from "@/components/template/Pagina";
import { useRef, useState } from "react";

export default function () {
  const qtdCaracteres = 400
  const [caracteresRestantes, setCaracteresRestantes] = useState(qtdCaracteres)
  const refTexto = useRef<any>()
  const contador = useRef<any>()

  const iniciarContador = () => {
    clearTimeout(contador.current)
    contador.current = setTimeout(()=>{
      let qntdCaracteresDigitados = refTexto.current.value.length
      setCaracteresRestantes(qtdCaracteres - qntdCaracteresDigitados)
    },1000)
  }

  return (
    <Pagina titulo="Contador de Caracteres" subtitulo="Usando uma referencia para controlar o tempo">
      <Display texto={'Digite o texto'} textoComplementar={`${caracteresRestantes} caracteres restantes`} />
      <textarea
        ref={refTexto} onInput={iniciarContador}
        className={`border border-zinc-700 rounded bg-zinc-700 
          text-white text-2xl w-3/5 h-72 p-5`}
      />
    </Pagina>
  )
}