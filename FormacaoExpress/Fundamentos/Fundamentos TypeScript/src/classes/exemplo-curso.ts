import { Aula } from "./aula";
import { Curso } from "./curso";

const aulas: Aula[] = [
  new Aula('Introdução ao Typescript', 'video1.mp4', 10),
  new Aula('Tipos de Dados', 'video2.mp4', 20),
  new Aula('Funções', 'video3.mp4', 30),
];

const novoCurso = new Curso(
  'Iniciando com Typescript',
  'Guilherme',
  'Curso para iniciantes em Typescript',
  aulas
);

console.log(novoCurso);
console.log(novoCurso.duracaoTotal);