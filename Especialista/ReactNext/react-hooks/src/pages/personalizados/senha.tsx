import InputFormatado from "@/components/formulario/InputFormatado";
import Pagina from "@/components/template/Pagina";
import useStateValidado from "@/data/hooks/useStateValidado";

export default function () {
  const validaSenha = (senha: string) => {
    let correspondencia = senha.match(/[\d\S]{8,}/)
    return correspondencia?.[0].length === senha.length
  }

  const [senha, setSenha, senhaValida] = useStateValidado('', validaSenha)
  let borda
  if(senha === '') borda = 'border-none'
  else if(senhaValida) borda = 'border-green-600'
  else if(!senhaValida) borda = 'border-red-600'

  return (
    <Pagina titulo="Validando Senha" subtitulo="Usando um hook personalizado para validação">
      <InputFormatado label="senha" tipo="text" valor={senha}
        onInput={(e) => setSenha(e.target.value)}
        className={`${borda} border-4 w-28 flex`} />
    </Pagina>
  )
}