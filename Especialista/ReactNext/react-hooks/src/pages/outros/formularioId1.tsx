import Flex from "@/components/template/Flex"
import Pagina from "@/components/template/Pagina"
import { useId } from "react"

export default function () {
  let id = useId();
  return (
    <Pagina titulo="Conhecendo o hook useId" subtitulo="Usando useId em um formulário">
      <Flex center>
        <label className="m-1" htmlFor={`nome-${id}`}>Nome:</label>
        <input id={`nome-${id}`} type="text" className="m-2 text-gray-600 p-2 rounded-md"/>
      </Flex >
      <Flex center>
        <label className="m-1" htmlFor={`sorenome-${id}`}>Sorenome:</label>
        <input id={`sorenome-${id}`} type="text" className="m-2 text-gray-600 p-2 rounded-md"/>
      </Flex>
    </Pagina>
  )
}