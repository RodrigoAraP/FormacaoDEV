import { useContext } from "react";
import contextoTema from "../context/TemaProvider";

export default function useTema(){
  return useContext(contextoTema)
}