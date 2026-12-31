import Link from "next/link";
import { Bloco, Lista, Titulo } from "@/components/ui";
import { meses } from "@/data/curriculo";
export default function Dashboard() {
  const atual = 1;
  return <>
    <Titulo sub="EVEREXT Academy · Síndico Profissional 360°, programa de 12 meses">Olá, Aluno Demonstração</Titulo>
    <section className="mb-6 rounded bg-marinho p-6 text-white">
      <h2 className="font-serif text-xl">Mês {atual} de 12: {meses[0][0]}</h2>
      <p className="text-slate-300">Progresso demonstrativo: 4% do programa</p>
      <ol className="my-5 grid grid-cols-12 gap-1" aria-label="Cronograma de 12 meses">
        {meses.map(([d], i) => <li key={d} title={d} className={`border-t-8 pt-1 text-center text-xs ${i < atual ? "border-latao" : "border-white/20"}`}>{i + 1}</li>)}
      </ol>
      <Link href="/formacao" className="inline-block rounded bg-white px-4 py-2 font-semibold text-marinho">Abrir minha formação</Link>
    </section>
    <div className="grid gap-5 md:grid-cols-2">
      <Bloco titulo="Próxima aula"><Link href="/aulas/aula-01" className="font-semibold underline">Aula 01: O condomínio como patrimônio coletivo</Link><p>Módulo atual: Módulo 1 (demonstrativo), 2 horas</p></Bloco>
      <Bloco titulo="Atividades pendentes"><Lista itens={["Ler a Aula 01", "Atividade individual da Aula 01", "Projeto do mês: diagnóstico patrimonial"]}/></Bloco>
      <Bloco titulo="Atividades recentes (fictícias)"><Lista itens={["Acesso ao plano de estudos", "Matrícula de demonstração criada"]}/></Bloco>
      <Bloco titulo="Desempenho (fictício)"><dl className="grid grid-cols-3 text-center">
        {[["Aulas","0/1"],["Média","—"],["Horas","1h"]].map(([k, v]) => <div key={k}><dt className="text-sm text-slate-500">{k}</dt><dd className="font-serif text-3xl text-marinho">{v}</dd></div>)}
      </dl></Bloco>
    </div></>;
}
