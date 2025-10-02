import { useEffect, useState } from "react";

function getTamanhoJanela() {
  if (typeof window !== 'undefined') {
    const { innerWidth: largura, innerHeight: altura } = window
    return { largura, altura }
  } else {
    return { largura: -1, altura: -1 }
  }
}

export default function useTamanhoJanela() {
  const [tamanhoJanela, setTamanhoJanela] = useState(getTamanhoJanela())

  useEffect(() => {
    const tamanhoMudou = () => setTamanhoJanela(getTamanhoJanela())
    window.addEventListener('resize', tamanhoMudou)

    return () => window.removeEventListener('resize', tamanhoMudou)
  }, [])

  const entre = (min: number, max: number) =>
    tamanhoJanela.largura >= min &&
    tamanhoJanela.largura <= max

  const dimensoes = {
    sm: entre(Number.MIN_VALUE, 768),
    md: entre(768, 1024),
    lg: entre(1024, 1280),
    xl: entre(1280, 1536),
    '2xl': entre(1536, Number.MAX_VALUE),
  }

  const tamanhoVerdadeiro = Object.entries(dimensoes).filter((el) => el[1])

  return tamanhoVerdadeiro[0]?.[0]
}
