import { Titulo } from "@/components/ui";
import { meses } from "@/data/curriculo";
export default function Disciplinas() {
  return <><Titulo sub="Disciplina principal e projeto prático de cada mês">Disciplinas</Titulo>
    <ol className="divide-y rounded border border-slate-200 bg-white">{meses.map(([d, p], i) =>
      <li key={d} className="grid gap-1 p-4 sm:grid-cols-[5rem_1fr_1fr]"><span>Mês {i + 1}</span><strong>{d}</strong><span className="text-slate-600">{p}</span></li>)}</ol></>;
}
