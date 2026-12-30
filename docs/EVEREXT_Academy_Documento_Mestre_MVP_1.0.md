# EVEREXT Academy

## Documento Mestre do Projeto --- MVP 1.0

**Responsável:** EVEREXT Inteligência Imobiliária\
**Produto:** EVEREXT Academy\
**Versão do documento:** 1.0\
**Data:** 30 de dezembro de 2026\
**Status:** Planejamento concluído; início da implementação da fundação
do MVP.

------------------------------------------------------------------------

## 1. Visão geral

A **EVEREXT Academy** será uma plataforma digital de formação
profissional, desenvolvimento de competências e gestão do conhecimento
na área de gestão condominial.

O primeiro uso será individual, como ambiente de estudos e preparação
profissional para Síndico Profissional. A arquitetura deverá permitir
uma futura expansão para vários alunos, cursos, instrutores e eventual
comercialização da plataforma.

A Academy deverá ser mais do que um repositório de aulas: será um
ambiente estruturado de aprendizagem, prática, avaliação e
desenvolvimento de ferramentas profissionais.

### 1.1 Objetivo principal do MVP

Construir uma plataforma web responsiva que permita:

-   Organizar uma formação profissional completa.
-   Estruturar conteúdos em núcleos, disciplinas, módulos e aulas.
-   Acompanhar o progresso individual.
-   Aplicar exercícios e avaliações.
-   Organizar uma biblioteca técnica.
-   Simular situações reais de gestão condominial.
-   Disponibilizar ferramentas de apoio à atuação profissional.

### 1.2 Princípios do produto

-   Tecnologia como infraestrutura de aprendizagem.
-   Interface simples, profissional e intuitiva.
-   Conteúdo organizado e progressivo.
-   Aprendizagem teórica e prática.
-   Segurança e privacidade desde a fundação.
-   Arquitetura preparada para expansão.
-   Desenvolvimento incremental, com validação de cada etapa.

------------------------------------------------------------------------

## 2. Público e modelo de evolução

### Fase inicial

-   Público: um usuário individual.
-   Finalidade: formação e desenvolvimento profissional.
-   Acesso: login individual.
-   Conteúdo: inicialmente voltado à formação de Síndico Profissional.

### Evolução futura

A estrutura deverá permitir:

-   Cadastro de múltiplos alunos.
-   Diferentes cursos e trilhas de aprendizagem.
-   Instrutores e administradores.
-   Turmas e matrículas.
-   Certificados, se forem definidos requisitos e critérios próprios.
-   Planos de acesso e eventual comercialização.
-   Conteúdo e ferramentas específicos para profissionais e
    organizações.

A expansão multiusuário deve ser considerada na arquitetura desde o
início, mas não deve aumentar desnecessariamente a complexidade do
primeiro MVP.

------------------------------------------------------------------------

## 3. Identidade visual e experiência

### Posicionamento visual

A identidade deverá transmitir:

-   Profissionalismo.
-   Conhecimento.
-   Organização.
-   Tecnologia.
-   Confiança.
-   Excelência na gestão condominial.

### Diretrizes

-   Azul-marinho como cor institucional principal.
-   Branco e tons de cinza como cores de apoio.
-   Tipografia moderna, legível e consistente.
-   Interface limpa, sem excesso de elementos.
-   Navegação intuitiva.
-   Layout responsivo para desktop, tablet e celular.
-   Dashboard com indicadores claros e hierarquia visual bem definida.

### Experiência desejada

O aluno deverá conseguir identificar rapidamente:

-   Onde está em sua formação.
-   O que já concluiu.
-   O que deve estudar em seguida.
-   Quais atividades estão pendentes.
-   Como está seu desempenho.
-   Quais competências precisam de reforço.

------------------------------------------------------------------------

## 4. Arquitetura tecnológica proposta

A arquitetura inicial considerada é:

  -----------------------------------------------------------------------
  Camada                  Tecnologia              Responsabilidade
  ----------------------- ----------------------- -----------------------
  Assistente de           Claude.ai               Planejamento, geração e
  desenvolvimento                                 revisão de código

  Frontend e aplicação    Next.js e React         Interface e
                                                  funcionalidades web

  Linguagem               TypeScript              Tipagem e organização
                                                  do código

  Estilização             Tailwind CSS            Sistema visual e
                                                  responsividade

  Banco de dados          Supabase / PostgreSQL   Persistência dos dados

  Autenticação            Supabase Auth           Login e controle de
                                                  sessão

  Arquivos                Supabase Storage        Materiais e documentos

  Versionamento           Git e GitHub            Histórico e colaboração

  Hospedagem futura       Vercel                  Publicação da aplicação
  -----------------------------------------------------------------------

**Observação:** a arquitetura e as versões das dependências deverão ser
confirmadas pelo Claude antes da implementação. A escolha final deverá
considerar compatibilidade, manutenção e simplicidade.

### 4.1 Papel de cada ambiente

**Claude.ai** - Apoiar a arquitetura e o planejamento. - Gerar e revisar
código. - Explicar decisões técnicas. - Ajudar a diagnosticar erros. -
Produzir documentação e testes.

**GitHub** - Manter o repositório oficial. - Registrar alterações e
versões. - Permitir recuperação do histórico. - Organizar o
desenvolvimento.

**Ambiente local de desenvolvimento** - Permitir executar a aplicação. -
Instalar dependências. - Testar funcionalidades. - Verificar erros e
comportamento da interface.

O Visual Studio Code e o GitHub Desktop foram sugeridos como ferramentas
possíveis para o ambiente local. A instalação e configuração ainda
precisam ser confirmadas.

**Supabase** - Armazenar dados. - Gerenciar autenticação. - Armazenar
arquivos. - Aplicar políticas de acesso.

**Vercel** - Hospedar e publicar a aplicação quando a versão estiver
pronta.

### 4.2 Fluxo de trabalho

1.  Definir a etapa e seus critérios de aceite.
2.  Preparar uma instrução objetiva para o Claude.ai.
3.  Analisar a proposta técnica.
4.  Aprovar a implementação.
5.  Gerar ou alterar os arquivos.
6.  Executar a aplicação.
7.  Testar os resultados.
8.  Corrigir problemas.
9.  Registrar a versão aprovada no GitHub.
10. Avançar para a próxima etapa.

A integração do GitHub com o Claude foi informada como conectada. O
acesso efetivo ao repositório e as permissões disponíveis deverão ser
verificados no início da implementação.

------------------------------------------------------------------------

## 5. Estrutura acadêmica da formação

A formação será organizada em oito núcleos.

### Núcleo 1 --- Engenharia e Gestão Patrimonial

**Prioridade inicial de especialização.**

Disciplinas:

1.  Construção Civil.
2.  Patologia Predial.
3.  Inspeção Predial.
4.  Manutenção Predial.
5.  Sistemas Prediais.
6.  Gestão de Ativos.
7.  Gestão de Obras.

### Núcleo 2 --- Administração e Inteligência Financeira

Conteúdos previstos:

-   Administração condominial.
-   Planejamento orçamentário.
-   Gestão de receitas e despesas.
-   Inadimplência.
-   Fluxo de caixa.
-   Prestação de contas.
-   Análise de custos e indicadores.

### Núcleo 3 --- Operações e Produtividade

Conteúdos previstos:

-   Rotinas operacionais.
-   Gestão de equipes.
-   Procedimentos e padrões.
-   Gestão de fornecedores.
-   Indicadores operacionais.
-   Melhoria contínua.

### Núcleo 4 --- Infraestrutura e Sistemas Prediais

Conteúdos previstos:

-   Sistemas elétricos.
-   Sistemas hidráulicos.
-   Elevadores.
-   Bombas e reservatórios.
-   Sistemas de incêndio.
-   Climatização e ventilação.
-   Equipamentos e infraestrutura.

### Núcleo 5 --- Direito e Governança Condominial

Conteúdos previstos:

-   Código Civil e condomínio edilício.
-   Convenção e regimento interno.
-   Assembleias.
-   Direitos e deveres.
-   Responsabilidades do síndico.
-   Contratos.
-   Governança e documentação.

### Núcleo 6 --- Segurança e Gestão de Riscos

Conteúdos previstos:

-   Prevenção de acidentes.
-   Segurança patrimonial.
-   Prevenção e combate a incêndio.
-   Gestão de emergências.
-   Matriz de riscos.
-   Planos de contingência.
-   Gestão de seguros.

### Núcleo 7 --- Tecnologia e Inovação

Conteúdos previstos:

-   Sistemas de gestão condominial.
-   Automação.
-   Inteligência artificial.
-   Dados e indicadores.
-   Segurança da informação.
-   Comunicação digital.
-   Inovação operacional.

### Núcleo 8 --- Estratégia e Valorização Imobiliária

Conteúdos previstos:

-   Valorização patrimonial.
-   Planejamento de melhorias.
-   Experiência dos moradores.
-   Sustentabilidade.
-   Eficiência de recursos.
-   Estratégia de longo prazo.

### 5.1 Referências técnicas iniciais

O conteúdo de engenharia e gestão patrimonial poderá considerar, entre
outras referências, as seguintes normas:

-   ABNT NBR 5674 --- Gestão da manutenção de edificações.
-   ABNT NBR 16747 --- Inspeção predial.
-   ABNT NBR 16280 --- Reformas em edificações.
-   ABNT NBR 15575 --- Desempenho de edificações habitacionais.
-   ABNT NBR 14037 --- Manuais de uso, operação e manutenção.
-   ABNT NBR 5410 --- Instalações elétricas de baixa tensão.
-   ABNT NBR 5626 --- Sistemas prediais de água.

A plataforma deverá registrar edição, vigência, fonte e data de consulta
dos materiais normativos. O acesso a normas técnicas deverá respeitar
direitos autorais e condições de licenciamento.

**Limite profissional:** o síndico deve saber reconhecer sinais de
anomalias, compreender relatórios, avaliar propostas e coordenar
intervenções. Projetos, laudos, inspeções técnicas e serviços
regulamentados devem ser realizados por profissionais legalmente
habilitados, com as respectivas responsabilidades técnicas.

------------------------------------------------------------------------

## 6. Módulos funcionais do MVP

### 6.1 Dashboard do aluno

Deverá apresentar:

-   Progresso geral da formação.
-   Progresso por núcleo e disciplina.
-   Metas de estudo.
-   Atividades recentes.
-   Próximas atividades.
-   Aulas pendentes.
-   Resultados de avaliações.
-   Indicadores de aprendizagem.

### 6.2 Formação profissional

Hierarquia de conteúdo:

**Núcleo → Disciplina → Módulo → Aula**

Cada aula poderá conter:

-   Título.
-   Objetivos de aprendizagem.
-   Texto ou conteúdo principal.
-   Materiais complementares.
-   Referências.
-   Exercícios associados.
-   Estado de conclusão.

### 6.3 Biblioteca técnica

Categorias iniciais:

-   Legislação.
-   Normas técnicas.
-   Apostilas.
-   Manuais.
-   Modelos de documentos.
-   Vídeos e referências externas.
-   Materiais complementares.

Recursos desejados:

-   Busca.
-   Filtros por categoria.
-   Associação a núcleos e disciplinas.
-   Identificação da fonte e data.
-   Armazenamento de arquivos, conforme direitos de uso.

### 6.4 Exercícios e avaliações

Funcionalidades:

-   Questões objetivas.
-   Questionários.
-   Provas.
-   Desafios práticos.
-   Histórico de tentativas.
-   Resultado e feedback.
-   Identificação de assuntos que precisam de reforço.

### 6.5 Laboratório condominial

Ambiente de simulações com condomínios fictícios e situações práticas.

Caso de referência já proposto:

-   Condomínio residencial fictício com 80 apartamentos.
-   Dois elevadores.
-   Piscina.
-   Academia.
-   Garagem subterrânea.
-   Jardins.
-   Portaria 24 horas.

Ocorrências possíveis:

-   Infiltração na garagem.
-   Aumento inesperado do consumo de água.
-   Falhas em elevadores.
-   Deterioração de fachada.

O aluno deverá analisar os cenários, identificar prioridades, propor
encaminhamentos e justificar decisões. As simulações não substituem
laudos ou avaliações técnicas reais.

### 6.6 Ferramentas profissionais

Ferramentas previstas:

-   Checklists de inspeção visual e acompanhamento.
-   Plano de manutenção.
-   Inventário patrimonial.
-   Matriz de riscos.
-   Controle de fornecedores.
-   Acompanhamento de obras.
-   Modelos de relatórios gerenciais.
-   Registro de ocorrências.

### 6.7 Desempenho e competências

Acompanhar:

-   Evolução dos estudos.
-   Aulas concluídas.
-   Resultados de avaliações.
-   Competências desenvolvidas.
-   Pontos de dificuldade.
-   Recomendações de revisão.

### 6.8 Tutor de IA --- fase posterior

O tutor deverá ser preparado como evolução futura, não como requisito
bloqueador da primeira entrega.

Possíveis capacidades:

-   Explicar conteúdos.
-   Responder perguntas sobre materiais autorizados.
-   Criar exercícios.
-   Corrigir respostas e justificar feedback.
-   Simular situações condominiais.
-   Recomendar revisões.
-   Apoiar o desenvolvimento de raciocínio gerencial.

A implantação deverá considerar custos, segurança, qualidade das
respostas e fundamentação em fontes confiáveis.

------------------------------------------------------------------------

## 7. Método de aprendizagem

A Academy deverá apoiar um método misto:

1.  **Teoria:** estudo de conceitos e fundamentos.
2.  **Estudo visual:** diagramas, imagens e esquemas.
3.  **Estudo de caso:** análise de situações concretas.
4.  **Laboratório gerencial:** tomada de decisões e elaboração de
    planos.
5.  **Avaliação:** verificação do conhecimento e das competências.

A formação deverá combinar conhecimento técnico, capacidade de análise,
gestão e prática profissional.

------------------------------------------------------------------------

## 8. Método de gestão condominial associado

Foi concebido o método **5P --- Performance Patrimonial Predial**, como
possível metodologia própria de gestão e aplicação prática na Academy.

Os cinco pilares:

1.  **Preservar:** conservar o patrimônio e prolongar a vida útil dos
    ativos.
2.  **Poupar:** otimizar recursos e reduzir desperdícios.
3.  **Produtividade:** melhorar processos, equipes e serviços.
4.  **Prevenir:** antecipar falhas e reduzir riscos.
5.  **Potencializar:** elevar a qualidade, a eficiência e a valorização
    do empreendimento.

Indicadores que poderão ser trabalhados:

-   Custo por unidade.
-   Consumo de água por unidade.
-   Consumo de energia por área.
-   Inadimplência.
-   Percentual de manutenção preventiva executada.
-   Retrabalho.
-   Disponibilidade de equipamentos.
-   Satisfação dos moradores.
-   Execução orçamentária.

Comparações entre condomínios deverão considerar características
compatíveis, como porte, infraestrutura, idade, ocupação e serviços
oferecidos.

------------------------------------------------------------------------

## 9. Segurança, privacidade e qualidade

Requisitos desde a fundação:

-   Autenticação obrigatória para áreas privadas.
-   Cadastro público irrestrito desabilitado inicialmente.
-   Acesso controlado por usuário.
-   Políticas de Row Level Security (RLS) no Supabase.
-   Segredos e chaves mantidos em variáveis de ambiente.
-   Nunca inserir credenciais no código ou repositório.
-   Validação de dados e formulários.
-   Tratamento adequado de erros.
-   Separação entre dados de usuários.
-   Testes das funcionalidades.
-   Documentação de instalação e manutenção.
-   Utilização de dados fictícios no ambiente de desenvolvimento.

A segurança deverá ser testada; não basta apenas declarar que está
implementada.

------------------------------------------------------------------------

## 10. Plano de implementação

O desenvolvimento será incremental e dividido em seis etapas principais.

  -----------------------------------------------------------------------
  Etapa                   Escopo                  Resultado esperado
  ----------------------- ----------------------- -----------------------
  1\. Fundação            Estrutura, identidade   Base visual funcional
                          visual, navegação e     
                          dashboard inicial       

  2\. Autenticação        Login, acesso           Acesso seguro
                          controlado e proteção   
                          de páginas              

  3\. Formação            Núcleos, disciplinas,   Estrutura acadêmica
                          módulos e aulas         navegável

  4\. Aprendizagem        Progresso, exercícios e Acompanhamento do aluno
                          avaliações              

  5\. Gestão do           Biblioteca e            Conteúdo e prática
  conhecimento            laboratório condominial integrados

  6\. Finalização         Testes, segurança,      MVP validado e
                          documentação e          publicado
                          publicação              
  -----------------------------------------------------------------------

### 10.1 Critério de avanço

Cada etapa deverá ter:

-   Objetivo definido.
-   Arquivos e alterações identificados.
-   Implementação funcional.
-   Testes executados.
-   Problemas conhecidos documentados.
-   Aprovação antes de avançar.

Não construir todo o sistema em uma única resposta ou etapa.

------------------------------------------------------------------------

## 11. Organização inicial do repositório

Nome previsto do repositório:

`everext-academy`

Visibilidade recomendada: **privado** durante o desenvolvimento.

Estrutura de pastas sugerida, a confirmar pelo arquiteto de software:

``` text
everext-academy/
├── app/
│   ├── (public)/
│   ├── (dashboard)/
│   ├── login/
│   └── layout.tsx
├── components/
│   ├── layout/
│   ├── dashboard/
│   ├── learning/
│   └── ui/
├── lib/
│   ├── supabase/
│   ├── utils/
│   └── validations/
├── public/
├── docs/
│   ├── architecture.md
│   ├── product-requirements.md
│   └── implementation-plan.md
├── types/
├── tests/
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

A estrutura final deverá acompanhar as convenções da versão do Next.js
escolhida. Não criar pastas ou arquivos vazios sem necessidade.

------------------------------------------------------------------------

## 12. Modelo de dados inicial --- proposta conceitual

O esquema definitivo deverá ser elaborado e validado antes de criar as
tabelas no Supabase.

Entidades conceituais previstas:

  Entidade              Finalidade
  --------------------- -------------------------------------
  profiles              Perfil e dados básicos do usuário
  learning_nuclei       Oito núcleos de formação
  disciplines           Disciplinas vinculadas aos núcleos
  modules               Módulos de cada disciplina
  lessons               Aulas e conteúdos
  lesson_progress       Progresso do usuário por aula
  resources             Materiais da biblioteca
  assessments           Avaliações e questionários
  questions             Questões das avaliações
  answer_options        Alternativas das questões
  assessment_attempts   Tentativas e resultados
  assessment_answers    Respostas registradas
  case_studies          Casos e simulações condominiais
  professional_tools    Ferramentas e modelos profissionais

Requisitos de modelagem:

-   Identificadores estáveis.
-   Relacionamentos e integridade referencial.
-   Datas de criação e atualização.
-   Estados de publicação quando aplicável.
-   Separação dos dados de cada usuário.
-   Políticas RLS.
-   Possibilidade de expansão para múltiplos cursos e alunos.

------------------------------------------------------------------------

## 13. Mapa inicial de navegação

``` text
EVEREXT Academy
│
├── Dashboard
│
├── Formação
│   ├── Núcleos
│   │   ├── Disciplinas
│   │   │   ├── Módulos
│   │   │   │   └── Aulas
│
├── Biblioteca Técnica
│   ├── Legislação
│   ├── Normas
│   ├── Apostilas
│   └── Documentos
│
├── Exercícios e Avaliações
│   ├── Questionários
│   ├── Provas
│   └── Histórico
│
├── Laboratório Condominial
│   ├── Casos
│   └── Simulações
│
├── Ferramentas Profissionais
│   ├── Checklists
│   ├── Manutenção
│   ├── Matriz de Riscos
│   └── Relatórios
│
├── Desempenho
│
└── Perfil e Configurações
```

------------------------------------------------------------------------

## 14. Primeira instrução de trabalho para o Claude.ai

O seguinte texto deverá ser utilizado como briefing inicial na conversa
de desenvolvimento do Claude:

> Vamos iniciar a construção da EVEREXT Academy.
>
> O GitHub já está conectado ao Claude. Utilize o repositório
> `everext-academy` como referência oficial do projeto.
>
> Quero iniciar a Etapa 1 --- Fundação do MVP.
>
> Antes de programar:
>
> 1.  Analise o conteúdo atual do repositório.
> 2.  Apresente a arquitetura técnica recomendada.
> 3.  Defina a estrutura de pastas.
> 4.  Planeje a interface principal e a navegação.
> 5.  Prepare a identidade visual premium e tecnológica da EVEREXT
>     Academy.
> 6.  Defina os componentes básicos do Dashboard.
> 7.  Identifique as dependências e configurações necessárias.
>
> Tecnologias previstas: - Next.js - React - TypeScript - Tailwind CSS -
> Supabase - GitHub
>
> Não implemente autenticação ou funcionalidades avançadas nesta
> primeira etapa.
>
> Quero primeiro uma fundação visual funcional, responsiva e organizada.
>
> Apresente o plano e aguarde minha aprovação antes de realizar
> alterações no projeto.
>
> Trabalhe com código limpo, documentado e preparado para expansão
> futura.

------------------------------------------------------------------------

## 15. Papéis no desenvolvimento

### Claude.ai

-   Analisar o repositório.
-   Propor arquitetura.
-   Gerar e revisar código.
-   Explicar implementações.
-   Auxiliar na identificação e correção de erros.
-   Produzir documentação e testes.

### Eva / ChatGPT

-   Coordenar o planejamento do produto.
-   Organizar requisitos e prioridades.
-   Revisar propostas técnicas.
-   Ajudar a analisar código e erros apresentados.
-   Preparar instruções para o Claude.
-   Acompanhar critérios de aceite e evolução do MVP.

### Responsável pelo projeto

-   Validar decisões e funcionalidades.
-   Executar as instruções no ambiente de desenvolvimento.
-   Acompanhar os testes.
-   Aprovar cada etapa.
-   Aprender progressivamente sobre a tecnologia e a operação da
    plataforma.

------------------------------------------------------------------------

## 16. Estado atual e próximos passos

### Decisões já tomadas

-   Nome: EVEREXT Academy.
-   Objetivo: formação e desenvolvimento profissional em gestão
    condominial.
-   Plataforma: aplicação web própria.
-   Assistente de desenvolvimento: Claude.ai.
-   GitHub: conta existente e conexão com Claude informada como
    concluída.
-   Repositório previsto: `everext-academy`.
-   Público inicial: individual.
-   Expansão futura: multiusuário.
-   Identidade visual: premium, tecnológica e corporativa.
-   Paleta: azul-marinho, branco e cinza.
-   Arquitetura prevista: Next.js, React, TypeScript, Tailwind CSS e
    Supabase.
-   Primeira prioridade acadêmica: Engenharia e Gestão Patrimonial.
-   Tutor de IA: evolução posterior.

### Próxima ação

1.  Abrir uma conversa de desenvolvimento no Claude.ai.
2.  Disponibilizar o repositório `everext-academy`.
3.  Enviar a instrução inicial da seção 14.
4.  Solicitar a análise do repositório e a proposta da Etapa 1.
5.  Trazer a resposta para revisão técnica e aprovação.
6.  Só então iniciar as alterações no código.

### Estado do projeto

**Planejamento do MVP:** estruturado.\
**Arquitetura:** proposta, pendente de validação técnica.\
**Implementação:** ainda não iniciada.\
**Próximo marco:** fundação visual e navegação funcional.

------------------------------------------------------------------------

## 17. Diretriz final

A EVEREXT Academy deverá ser construída como um ativo tecnológico da
EVEREXT Inteligência Imobiliária.

O objetivo não é apenas criar uma ferramenta temporária de estudos, mas
estabelecer uma plataforma que possa evoluir para um ambiente
profissional de formação, gestão do conhecimento e desenvolvimento de
competências condominiais.

**Construir com método, validar por etapas e evoluir com segurança.**