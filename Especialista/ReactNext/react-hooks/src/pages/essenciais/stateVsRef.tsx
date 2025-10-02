import Botao from "@/components/template/Botao";
import Display from "@/components/template/Display";
import Flex from "@/components/template/Flex";
import Pagina from "@/components/template/Pagina";
import { useRef, useState } from "react";

export default function () {
  const [estado, setEstado] = useState(0)
  const referencia = useRef(0)

  const incrementarReferencia = () => referencia.current++

  return (
    <Pagina titulo="Referencia Vs State" subtitulo="Entendedo useRef">
      <Display texto={`R: ${referencia.current} | S: ${estado}`} />
      <Flex gap={5}> 
        <Botao onClick={() => incrementarReferencia()}
        redondo tamanho="2xl" cor="bg-pink-500" texto="R+" />
        <Botao onClick={() => setEstado(estado + 1)}
          redondo tamanho="2xl" cor="bg-green-500" texto="S+" />
      </Flex>
    </Pagina>
  )
}