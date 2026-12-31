import { notFound } from "next/navigation";
import { Titulo } from "@/components/ui";
const secoes: Record<string, string> = { biblioteca: "Biblioteca Técnica", laboratorio: "Laboratório Condominial",
  avaliacoes: "Exercícios e Avaliações", desempenho: "Meu Desempenho", ferramentas: "Ferramentas Profissionais", configuracoes: "Configurações" };
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(secoes).map(secao => ({ secao }));
export default async function Secao({ params }: { params: Promise<{ secao: string }> }) {
  const nome = secoes[(await params).secao];
  if (!nome) notFound();
  return <><Titulo>{nome}</Titulo><p>Esta área ainda não está disponível. Ela será construída em uma próxima etapa.</p></>;
}
