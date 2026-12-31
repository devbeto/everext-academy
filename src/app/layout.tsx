import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/source-sans-3";
import "@fontsource-variable/source-serif-4";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
export const metadata: Metadata = { title: "EVEREXT Academy", description: "Formação profissional em gestão condominial" };
export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="pt-BR"><body><div className="min-h-screen lg:grid lg:grid-cols-[17rem_1fr]">
    <Sidebar/><main className="w-full max-w-6xl p-5 md:p-10">
      <p className="mb-6 border-l-4 border-latao pl-3 text-sm text-slate-600">Ambiente de demonstração: aluno, progresso e notas são fictícios.</p>
      {children}</main></div></body></html>;
}
