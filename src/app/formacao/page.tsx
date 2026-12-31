import Link from "next/link";
import { Bloco, Lista, Titulo } from "@/components/ui";
import { eixos, nucleos } from "@/data/curriculo";
export default function Formacao() {
  return <><Titulo sub="Núcleo, disciplina, módulo e aula">Minha Formação</Titulo>
    <div className="mb-6 space-y-2">{nucleos.map((n, i) =>
      <details key={n.nome} open={i === 0} className="rounded border border-slate-200 bg-white p-4">
        <summary className="cursor-pointer font-serif text-lg text-marinho">Núcleo {i + 1}: {n.nome}</summary>
        <p className="mt-2 text-slate-600">{n.temas}</p>
        {n.disciplinas.length === 0 && <p className="mt-2 text-sm">Disciplinas ainda não publicadas.</p>}
        {n.disciplinas.map(d => <div key={d.titulo} className="mt-3 border-l-2 border-latao pl-4"><h3 className="font-semibold">{d.titulo}</h3>
          {d.modulos.map(m => <div key={m.titulo} className="pl-4"><h4>{m.titulo}</h4>
            {m.aulas.map(a => <Link key={a.href} href={a.href} className="block pl-4 underline">{a.titulo}</Link>)}</div>)}</div>)}
      </details>)}</div>
    <Bloco titulo="Eixos transversais, presentes nos 12 meses"><Lista itens={eixos}/></Bloco></>;
}
