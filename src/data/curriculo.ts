import type { Nucleo } from "@/types";
const n = (nome: string, temas: string): Nucleo => ({ nome, temas, disciplinas: [] });
export const nucleos: Nucleo[] = [
  { ...n("Engenharia e Gestão Patrimonial", "Sistemas construtivos, patologias, inspeção, manutenção e obras"),
    disciplinas: [{ titulo: "Fundamentos da Gestão Patrimonial", modulos: [{ titulo: "Módulo 1 (nome demonstrativo)",
      aulas: [{ titulo: "Aula 01: O condomínio como patrimônio coletivo", href: "/aulas/aula-01" }] }] }] },
  n("Finanças e Controladoria Condominial", "Orçamento, fluxo de caixa, inadimplência, auditoria e prestação de contas"),
  n("Operações e Gestão de Pessoas", "Equipes, terceirização, facilities, fornecedores e indicadores"),
  n("Infraestrutura e Sistemas Prediais", "Elétrica, hidráulica, elevadores, gás, incêndio e eficiência"),
  n("Direito e Governança Condominial", "Código Civil, convenção, assembleias, contratos e LGPD"),
  n("Segurança e Gestão de Riscos", "Controle de acesso, incêndio, emergências, crises e seguros"),
  n("Tecnologia e Inovação", "ERP, automação, inteligência artificial, dados e IoT"),
  n("Estratégia e Valorização Patrimonial", "Planejamento, sustentabilidade, investimentos e metas"),
];
export const eixos = ["Liderança, Comunicação e Negociação", "Compliance, Ética e Proteção de Dados",
  "Gestão de Projetos e Indicadores", "Desenvolvimento Profissional e Gestão de Negócios"];
export const meses: [string, string][] = [
  ["Engenharia e sistemas construtivos","Diagnóstico patrimonial"],["Inspeção e manutenção","Plano de manutenção"],
  ["Infraestrutura e obras","Plano de conservação"],["Contabilidade e finanças","Plano de contas"],
  ["Controladoria e auditoria","Orçamento anual"],["Operações e RH","Manual operacional"],
  ["Direito e governança","Manual de governança"],["Segurança e riscos","Plano de contingência"],
  ["Tecnologia e inovação","Projeto de gestão digital"],["Fornecedores, contratos e projetos","Plano de contratação"],
  ["Estratégia e valorização","Planejamento estratégico"],["Integração e especialização","Projeto integrador"]];
