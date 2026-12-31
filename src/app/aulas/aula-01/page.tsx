import { Bloco, Lista, Titulo } from "@/components/ui";
export default function Aula() {
  return <article className="max-w-3xl space-y-5">
    <Titulo sub="Núcleo 1 · Fundamentos da Gestão Patrimonial · 2 horas">O condomínio como patrimônio coletivo</Titulo>
    <Bloco titulo="Objetivo geral"><p>Compreender o condomínio como patrimônio coletivo formado por unidades, áreas comuns, sistemas construtivos, equipamentos e responsabilidades de gestão.</p></Bloco>
    <Bloco titulo="Texto da aula"><p>O conteúdo completo será publicado aqui. O original está no Plano de Estudos v2.0, seção 12.</p></Bloco>
    <Bloco titulo="Referências"><Lista itens={["Código Civil", "Lei nº 4.591/1964"]}/></Bloco>
    <Bloco titulo="Exercícios e avaliação"><p>Disponíveis em uma etapa futura.</p></Bloco>
  </article>;
}
