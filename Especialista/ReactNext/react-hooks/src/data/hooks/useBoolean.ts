import { useState } from "react";

export default function useBoolean(valor?: boolean) {
  const [ativo, setAtivo] = useState(valor ?? false)

  const toggleAtivo = () => setAtivo(!ativo)
  const ativoTrue = () => setAtivo(true)
  const ativoFalse = () => setAtivo(false)

  const r: [boolean, () => void, () => void, () => void] = [ativo, toggleAtivo, ativoTrue, ativoFalse]

  return r
}