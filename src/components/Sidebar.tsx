"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LayoutDashboard, GraduationCap, BookOpen, Library, FlaskConical, ClipboardCheck, BarChart3, Wrench, Settings, Menu, X } from "lucide-react";
const itens = [["/","Dashboard",LayoutDashboard],["/formacao","Minha Formação",GraduationCap],["/disciplinas","Disciplinas",BookOpen],
  ["/biblioteca","Biblioteca Técnica",Library],["/laboratorio","Laboratório Condominial",FlaskConical],["/avaliacoes","Exercícios e Avaliações",ClipboardCheck],
  ["/desempenho","Meu Desempenho",BarChart3],["/ferramentas","Ferramentas Profissionais",Wrench],["/configuracoes","Configurações",Settings]] as const;
export function Sidebar() {
  const path = usePathname();
  const [aberto, setAberto] = useState(false);
  return (
    <aside className="bg-marinho text-white lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto">
      <div className="flex items-center justify-between p-5">
        <span className="font-serif text-xl">EVEREXT Academy</span>
        <button className="lg:hidden" onClick={() => setAberto(!aberto)} aria-expanded={aberto} aria-label="Menu">{aberto ? <X/> : <Menu/>}</button>
      </div>
      <nav className={`${aberto ? "block" : "hidden"} px-3 pb-4 lg:block`}>
        {itens.map(([href, nome, Icone]) => {
          const ativo = href === "/" ? path === "/" : path.startsWith(href);
          return <Link key={href} href={href} onClick={() => setAberto(false)} aria-current={ativo ? "page" : undefined}
            className={`flex items-center gap-3 rounded px-3 py-2.5 text-sm ${ativo ? "bg-white text-marinho font-semibold" : "text-slate-200 hover:bg-white/10"}`}>
            <Icone size={18}/>{nome}</Link>;
        })}
      </nav>
    </aside>
  );
}
