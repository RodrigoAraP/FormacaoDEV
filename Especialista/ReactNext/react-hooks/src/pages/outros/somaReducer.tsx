import InputFormatado from "@/components/formulario/InputFormatado";
import Botao from "@/components/template/Botao";
import Display from "@/components/template/Display";
import Flex from "@/components/template/Flex";
import Pagina from "@/components/template/Pagina";
import { Reducer, useReducer } from "react";

function alteraDados(estadoAtual: any, acao: any) {
  switch (acao.type) {
    case 'ALTERA_NUM1':
      return { ...estadoAtual, num1: acao.novoValor, num1Valido: acao.novoValor >= 0 };
    case 'ALTERA_NUM2':
      return { ...estadoAtual, num2: acao.novoValor, num2Valido: acao.novoValor >= 0 };
    case 'SOMA':
      if (estadoAtual.num1Valido && estadoAtual.num2Valido) {
        return { ...estadoAtual, soma: estadoAtual.num1 + estadoAtual.num2 };
      } else {
        return { ...estadoAtual, soma: -9999 };
      }
  }
}

export default function () {
  const [dados, dispatchDados] = useReducer<Reducer<any, any>>(alteraDados, {
    num1: 0,
    num2: 0,
    num1Valido: false,
    num2Valido: false,
    soma: 0
  });

  return (
    <Pagina titulo="Soma com useState" subtitulo="Exexmplo de soma com useState">
      <Flex col centerCross>
        <Display texto='Faça uma soma'></Display>
        <Flex center>
          <InputFormatado tipo="number" valor={dados.num1} onInput={(e) => { dispatchDados({ type: 'ALTERA_NUM1', novoValor: +e.target.value }) }} />
          <span className="text-4xl ml-2">+</span>
          <InputFormatado tipo="number" valor={dados.num2} onInput={(e) => { dispatchDados({ type: 'ALTERA_NUM2', novoValor: +e.target.value }) }} />
          <Botao cor='bg-orange-400' texto="=" onClick={(e)=>dispatchDados({type: 'SOMA'})}/>
        </Flex>
        <Display texto={dados.soma} />
      </Flex>
    </Pagina>
  )
}