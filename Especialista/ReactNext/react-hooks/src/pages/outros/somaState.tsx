import InputFormatado from "@/components/formulario/InputFormatado";
import Botao from "@/components/template/Botao";
import Display from "@/components/template/Display";
import Flex from "@/components/template/Flex";
import Pagina from "@/components/template/Pagina";
import { useEffect, useState } from "react";

export default function () {
  // Criar 2 estados para os números a serem somados
  // Linkar os inputs com os estados
  // Monitorar a validade dos números. Um numero sera valido se for > 0
  // Fazer a soma clicando no botão se os números forem válidos
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [soma, setSoma] = useState(0);

  const valido = num1 >= 0 && num2 >= 0;

  function somar() {
    if (valido) setSoma(num1 + num2);
    else setSoma(-9999);
  }

  return (
    <Pagina titulo="Soma com useState" subtitulo="Exexmplo de soma com useState">
      <Flex col centerCross>
        <Display texto='Faça uma soma'></Display>
        <Flex center>
          <InputFormatado tipo="number" valor={num1} onInput={(e) => setNum1(+e.target.value)} />
          <span className="text-4xl ml-2">+</span>
          <InputFormatado tipo="number" valor={num2} onInput={(e) => setNum2(+e.target.value)} />
          <Botao cor='bg-orange-400' texto="=" onClick={somar} />
        </Flex>
        <Display texto={soma} />
      </Flex>
    </Pagina>
  )
}