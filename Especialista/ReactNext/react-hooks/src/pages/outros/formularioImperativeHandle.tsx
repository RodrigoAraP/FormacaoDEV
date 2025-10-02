import InputComReferencia from "@/components/formulario/InputComReferencia";
import Botao from "@/components/template/Botao";
import Flex from "@/components/template/Flex";
import Pagina from "@/components/template/Pagina";
import { useRef } from "react";

export default function () {
  const referencia = useRef<any>()

  const apagar = () => referencia.current.apagar()
  const padrao = () => referencia.current.textoPadrao()

  return (
    <Pagina titulo="Modificando uma referência"
      subtitulo="usando o useRef e useImperativeHandle">
      <Flex col center>
        <InputComReferencia tipo="text" ref={referencia} label="Digite o texto" />
        <Flex center>
          <Botao texto="Apagar" onClick={apagar}/>
          <Botao texto="Padrão" onClick={padrao}/>
        </Flex>
      </Flex>
    </Pagina>
  )
}