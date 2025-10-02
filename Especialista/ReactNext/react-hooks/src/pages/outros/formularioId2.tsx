import Pagina from "@/components/template/Pagina";
import InputComId from "@/components/formulario/inputComId";

export default function () {
  return (
    <Pagina titulo="Usando o hook useId em um componente" subtitulo="Reutilizando um componente com useId">
      <InputComId label="Nome" />
      <InputComId label="Sobrenome" />
    </Pagina>
  )
}