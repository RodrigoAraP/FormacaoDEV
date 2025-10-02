import Botao from "@/components/template/Botao";
import Display from "@/components/template/Display";
import Flex from "@/components/template/Flex";
import Pagina from "@/components/template/Pagina";
import { useState } from "react";

export default function Votacao() {
  const [dados, setDados] = useState({ votoRoxo: 0, votoVerde: 0 })

  // Pode ser que a variavel dados tenha algum menbro alterado durante a alteração do estado
  // const votoRoxo = () => setDados({votoRoxo: dados.votoRoxo+1, votoVerde: dados.votoVerde})
  const votoRoxo = () => setDados((dadosAtuais) => {
    return { votoRoxo: dadosAtuais.votoRoxo + 1, votoVerde: dadosAtuais.votoVerde }
  })
  const votoVerde = () => setDados((dadosAtuais) => {
    return { votoRoxo: dadosAtuais.votoRoxo, votoVerde: dadosAtuais.votoVerde + 1 }
  })
  const zerarVotacao = () => setDados({ votoRoxo: 0, votoVerde: 0 })

  return (
    <Pagina titulo="Votação" subtitulo="Usando estado com objeto">
      <Flex col center>
        <Display texto='Qual a melhor cor?'
          textoComplementar={`Verde: ${dados.votoVerde}  | Roxo: ${dados.votoRoxo}`} />
        <Flex gap={5}>
          <Botao onClick={votoVerde} cor="bg-green-600" redondo tamanho="2xl" />
          <Botao onClick={votoRoxo} cor="bg-purple-600" redondo tamanho="2xl" />
        </Flex>
        <Botao onClick={zerarVotacao} texto="Zerar" cor="bg-gray-700" tamanho="lg" />
      </Flex>
    </Pagina>
  )
}