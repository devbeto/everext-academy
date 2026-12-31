import type { ReactNode } from "react";
export const Titulo = ({ children, sub }: { children: ReactNode; sub?: string }) =>
  <header className="mb-8"><h1 className="font-serif text-3xl text-marinho">{children}</h1>{sub && <p className="mt-1 text-slate-600">{sub}</p>}</header>;
export const Bloco = ({ titulo, children }: { titulo: string; children: ReactNode }) =>
  <section className="rounded border border-slate-200 bg-white p-5"><h2 className="mb-3 font-serif text-lg text-marinho">{titulo}</h2>{children}</section>;
export const Lista = ({ itens }: { itens: string[] }) =>
  <ul className="divide-y divide-slate-100">{itens.map(i => <li key={i} className="py-2">{i}</li>)}</ul>;
