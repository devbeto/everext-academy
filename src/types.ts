export type Aula = { titulo: string; href: string };
export type Modulo = { titulo: string; aulas: Aula[] };
export type Disciplina = { titulo: string; modulos: Modulo[] };
export type Nucleo = { nome: string; temas: string; disciplinas: Disciplina[] };
