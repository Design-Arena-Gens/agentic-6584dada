export default function Home() {
  const pilares = [
    {
      titulo: "Infraestrutura de Dados Unificada",
      descricao:
        "Conecta bases processuais, sistemas internos de escritórios e fontes públicas em uma camada semântica única.",
      destaques: [
        "ETL jurídico com taxonomias compartilhadas",
        "APIs padronizadas (PJe, e-SAJ, eproc)",
        "Data Lake híbrido com metadados auditáveis",
      ],
    },
    {
      titulo: "IA Assistiva e Colaborativa",
      descricao:
        "Modelos especializados apoiam magistrados e advogados sem substituir a tomada de decisão humana.",
      destaques: [
        "Análise automatizada de precedentes correlatos",
        "Resumos e insights com RAG controlado",
        "Assistentes conversacionais multiagente",
      ],
    },
    {
      titulo: "Segurança, Ética e Conformidade",
      descricao:
        "Governança baseada em LGPD, ENCCLA e princípios constitucionais de transparência e isonomia.",
      destaques: [
        "Trilhas de auditoria e explainability jurídico",
        "Mecanismos de consentimento e anonimização",
        "Comitê conjunto de supervisão algorítmica",
      ],
    },
  ];

  const jornadas = [
    {
      etapa: "Captura e saneamento de dados",
      entregaveis: [
        "Coleta estruturada de petições, despachos e jurisprudência",
        "Deduplicação e classificação por assunto, instância e rito",
        "Indexação semântica bilingue e enriquecimento com embeddings",
      ],
    },
    {
      etapa: "Integração operacional",
      entregaveis: [
        "Painéis de fluxo processual unificado",
        "Alertas de movimentação e prazos por IA preditiva",
        "Roteamento inteligente de tarefas entre gabinetes e escritórios",
      ],
    },
    {
      etapa: "Decisão assistida",
      entregaveis: [
        "Simulação de cenários com base em histórico análogo",
        "Identificação de impactos coletivos e repercussão geral",
        "Geração de minutas e peças com revisão humana assistida",
      ],
    },
    {
      etapa: "Aprendizado contínuo",
      entregaveis: [
        "Feedback explícito de magistrados e advogados",
        "Avaliação contínua de viés e acurácia decisória",
        "Ciclo de melhoria orientado por indicadores de qualidade",
      ],
    },
  ];

  const roadmap = [
    {
      fase: "0-3 meses | Fundamentos",
      foco: "Definição de governança, inventário de dados e pilotos controlados.",
      itens: [
        "Acordo de cooperação técnica com escopo e salvaguardas",
        "Criação do catálogo de dados e matriz de sensibilidade",
        "MVP de monitoramento processual para uma vara/pasta",
      ],
    },
    {
      fase: "4-8 meses | Expansão",
      foco: "Escalar pipelines, treinar modelos especializados e integrar fluxos de trabalho.",
      itens: [
        "Conector seguro com tribunais parceiros e escritórios aderentes",
        "Deploy de modelos RAG com base em precedentes curados",
        "Integração de assistentes em PJe e sistemas internos",
      ],
    },
    {
      fase: "9-18 meses | Consolidação",
      foco: "Automação inteligente com métricas de impacto e transparência pública.",
      itens: [
        "Observabilidade contínua de decisões assistidas por IA",
        "Portal de transparência com KPIs e trilhas de auditoria",
        "Laboratório conjunto de inovação legal-tech",
      ],
    },
  ];

  const indicadores = [
    {
      titulo: "Eficiência Processual",
      metricas: [
        "Redução de 35% no tempo médio entre protocolo e despacho inicial",
        "Automação de 60% das tarefas repetitivas de secretarias e escritórios",
      ],
    },
    {
      titulo: "Qualidade Decisória",
      metricas: [
        "Aumento de 25% na consistência entre decisões similares",
        "Relatórios de explicabilidade acessíveis para partes e corregedorias",
      ],
    },
    {
      titulo: "Conformidade e Segurança",
      metricas: [
        "Selo de aderência LGPD e ENCCLA com auditorias semestrais",
        "Zero incidentes críticos de privacidade em 12 meses",
      ],
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-10%] h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-indigo-500/30 blur-3xl" />
        <div className="absolute bottom-[-30%] right-[-20%] h-[420px] w-[540px] rounded-full bg-sky-500/20 blur-3xl" />
        <div className="absolute bottom-[-35%] left-[-15%] h-[360px] w-[480px] rounded-full bg-purple-500/25 blur-3xl" />
      </div>

      <main className="relative mx-auto flex max-w-6xl flex-col gap-16 px-6 py-20 md:px-12 lg:px-16">
        <section className="grid gap-10 rounded-3xl border border-white/10 bg-slate-900/80 p-10 shadow-[0_25px_120px_-60px_rgba(59,130,246,0.65)] backdrop-blur">
          <div className="space-y-6">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-indigo-400/40 bg-indigo-500/20 px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-indigo-200">
              Integração Agente-Humano
            </span>
            <h1 className="text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
              Integração Inteligente entre Poder Judiciário e Advocacia por meio
              da IA
            </h1>
            <p className="max-w-3xl text-lg leading-relaxed text-slate-200">
              Proposta de arquitetura e roadmap para colaboração segura e
              transparente entre tribunais e escritórios de advocacia, usando
              inteligência artificial como catalisador de eficiência,
              previsibilidade e acesso à justiça.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-indigo-200">
                Visão
              </p>
              <p className="mt-3 text-base text-slate-100">
                Construir uma malha de serviços inteligentes que conecte dados,
                pessoas e decisões em todo o ecossistema de justiça.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-indigo-200">
                Benefício-chave
              </p>
              <p className="mt-3 text-base text-slate-100">
                Aumentar a eficiência e a consistência das decisões preservando
                segurança jurídica, imparcialidade e transparência.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-indigo-200">
                Público
              </p>
              <p className="mt-3 text-base text-slate-100">
                Magistrados, gestores de tribunais, advogados e áreas de
                inovação jurídica que buscam governança compartilhada com IA.
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          {pilares.map((pilar) => (
            <article
              key={pilar.titulo}
              className="flex flex-col gap-5 rounded-3xl border border-indigo-400/30 bg-slate-900/60 p-7 shadow-[0_15px_60px_-40px_rgba(129,140,248,0.75)]"
            >
              <header>
                <h2 className="text-xl font-semibold text-white">
                  {pilar.titulo}
                </h2>
                <p className="mt-3 text-sm text-slate-200">{pilar.descricao}</p>
              </header>
              <ul className="space-y-2 text-sm text-slate-100/80">
                {pilar.destaques.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 rounded-xl bg-indigo-500/10 px-3 py-2"
                  >
                    <span className="mt-1.5 h-2 w-2 rounded-full bg-indigo-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section className="rounded-3xl border border-white/10 bg-slate-900/70 p-10">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-white">
                Jornada de Valor Compartilhado
              </h2>
              <p className="text-base text-slate-200">
                Estrutura modular que permite a cooperação entre órgãos do
                judiciário e escritórios, respeitando as especificidades de cada
                instância e capacitando agentes humanos com IA confiável.
              </p>
              <div className="flex flex-wrap gap-3">
                {[
                  "Integração via APIs seguras",
                  "RAG jurídico multicanal",
                  "Ontologia comum de processos",
                  "Painéis colaborativos em tempo real",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-indigo-300/40 bg-indigo-500/10 px-4 py-1 text-xs font-medium uppercase tracking-widest text-indigo-100"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="grid gap-4">
              {jornadas.map((item) => (
                <div
                  key={item.etapa}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5"
                >
                  <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-200">
                    {item.etapa}
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-100/80">
                    {item.entregaveis.map((entrega) => (
                      <li key={entrega} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-slate-200" />
                        <span>{entrega}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.75fr_1fr]">
          <div className="h-full rounded-3xl border border-indigo-400/30 bg-gradient-to-br from-indigo-500/30 via-slate-950 to-slate-900 p-8 shadow-[0_25px_80px_-45px_rgba(14,165,233,0.65)]">
            <h2 className="text-2xl font-semibold text-white">
              Arquitetura de Integração Recomendada
            </h2>
            <p className="mt-4 text-sm text-slate-200">
              Ecossistema baseado em microsserviços e camadas de confiança.
            </p>
            <ol className="mt-6 space-y-5 text-sm text-slate-100/80">
              <li className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3">
                <span className="block text-xs font-semibold uppercase tracking-[0.25em] text-slate-300">
                  Camada 1
                </span>
                <span className="mt-1 block text-base text-white">
                  Conectores certificados para tribunais (PJe, eproc, e-SAJ) e
                  escritórios (ERP jurídico, GED, CRM).
                </span>
              </li>
              <li className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3">
                <span className="block text-xs font-semibold uppercase tracking-[0.25em] text-slate-300">
                  Camada 2
                </span>
                <span className="mt-1 block text-base text-white">
                  Lago de dados seguro com tokenização, controle de acesso
                  granular (ABAC) e malha semântica.
                </span>
              </li>
              <li className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3">
                <span className="block text-xs font-semibold uppercase tracking-[0.25em] text-slate-300">
                  Camada 3
                </span>
                <span className="mt-1 block text-base text-white">
                  Serviços de IA (RAG, sumarização, previsão de prazos) com
                  monitoramento de viés e explainability integrado.
                </span>
              </li>
              <li className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3">
                <span className="block text-xs font-semibold uppercase tracking-[0.25em] text-slate-300">
                  Camada 4
                </span>
                <span className="mt-1 block text-base text-white">
                  Interfaces colaborativas: dashboards para magistrados, squads
                  de atendimento e clientes corporativos.
                </span>
              </li>
            </ol>
          </div>

          <div className="grid gap-6">
            <article className="rounded-3xl border border-white/10 bg-slate-900/70 p-8">
              <h3 className="text-lg font-semibold text-white">
                Governança e Ética Aplicada
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-slate-100/80">
                <li className="flex gap-2">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-emerald-300" />
                  <span>
                    Comitê interinstitucional para revisar modelos e métricas de
                    justiça algorítmica.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-emerald-300" />
                  <span>
                    Cartilha de uso responsável com guidelines para magistrados,
                    servidores e advogados.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-emerald-300" />
                  <span>
                    Registro público de datasets, versões de modelos e políticas
                    de atualização contínua.
                  </span>
                </li>
              </ul>
            </article>

            <article className="rounded-3xl border border-indigo-300/30 bg-indigo-500/10 p-8">
              <h3 className="text-lg font-semibold text-white">
                Modelo de Cooperação
              </h3>
              <p className="mt-4 text-sm text-slate-100/80">
                Parcerias estruturadas em três frentes:
              </p>
              <ul className="mt-4 space-y-3 text-sm text-slate-100/80">
                <li>
                  <span className="font-semibold text-indigo-100">
                    Técnica:
                  </span>{" "}
                  squads multidisciplinares com cientistas de dados, analistas
                  jurídicos e TI.
                </li>
                <li>
                  <span className="font-semibold text-indigo-100">
                    Jurídica:
                  </span>{" "}
                  convênios que definem guarda de dados, responsabilidade e
                  direito de auditoria.
                </li>
                <li>
                  <span className="font-semibold text-indigo-100">
                    Cultural:
                  </span>{" "}
                  trilhas de capacitação e certificação contínua em IA aplicada
                  ao direito.
                </li>
              </ul>
            </article>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-slate-900/80 p-10">
          <h2 className="text-2xl font-semibold text-white">
            Roadmap de Implantação
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {roadmap.map((fase) => (
              <div
                key={fase.fase}
                className="rounded-3xl border border-indigo-300/40 bg-white/8 p-6"
              >
                <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-200">
                  {fase.fase}
                </h3>
                <p className="mt-3 text-sm text-slate-100/80">{fase.foco}</p>
                <ul className="mt-4 space-y-2 text-sm text-slate-100/80">
                  {fase.itens.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-indigo-200" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-9">
            <h2 className="text-2xl font-semibold text-white">
              Indicadores de Sucesso e Transparência
            </h2>
            <p className="mt-3 text-sm text-slate-200">
              Métricas combinadas permitem monitorar impacto, corrigir desvios e
              comunicar valor público.
            </p>
            <div className="mt-6 grid gap-5">
              {indicadores.map((grupo) => (
                <div
                  key={grupo.titulo}
                  className="rounded-2xl border border-white/10 bg-white/8 p-5"
                >
                  <h3 className="text-base font-semibold text-white">
                    {grupo.titulo}
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-100/80">
                    {grupo.metricas.map((metrica) => (
                      <li key={metrica} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-300" />
                        <span>{metrica}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <article className="rounded-3xl border border-emerald-300/30 bg-emerald-500/10 p-8">
              <h3 className="text-lg font-semibold text-white">
                Casos de Uso Prioritários
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-100/80">
                <li>
                  <span className="font-semibold text-emerald-100">
                    Gabinetes Digitais:
                  </span>{" "}
                  Assistentes que organizam fila de processos por criticidade e
                  risco, sugerindo precedentes relevantes.
                </li>
                <li>
                  <span className="font-semibold text-emerald-100">
                    Escritórios Parceiros:
                  </span>{" "}
                  Copilotos para redação de peças alinhadas às preferências de
                  cada tribunal e magistrado.
                </li>
                <li>
                  <span className="font-semibold text-emerald-100">
                    Cidadania:
                  </span>{" "}
                  Portais explicativos com linguagem acessível e status de
                  processos em tempo real.
                </li>
              </ul>
            </article>

            <article className="rounded-3xl border border-white/10 bg-slate-900/80 p-8">
              <h3 className="text-lg font-semibold text-white">
                Riscos e Mitigações
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-100/80">
                <li>
                  <span className="font-semibold text-white">
                    Viés algorítmico:
                  </span>{" "}
                  auditorias trimestrais, datasets balanceados e revisão humana
                  mandatória.
                </li>
                <li>
                  <span className="font-semibold text-white">
                    Vazamento de sigilo:
                  </span>{" "}
                  criptografia fim a fim, governança zero-trust e segregação
                  física de ambientes.
                </li>
                <li>
                  <span className="font-semibold text-white">
                    Resistência cultural:
                  </span>{" "}
                  programas de capacitação, laboratório de experimentação e
                  cases compartilhados.
                </li>
              </ul>
            </article>
          </div>
        </section>

        <section className="mb-12 rounded-3xl border border-indigo-400/30 bg-gradient-to-br from-indigo-500/25 via-slate-900 to-slate-950 p-10 text-center shadow-[0_30px_120px_-50px_rgba(99,102,241,0.85)]">
          <h2 className="text-3xl font-semibold text-white">
            Próximos Passos Recomendados
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-base text-slate-100/85">
            Forme um grupo de trabalho integrado, selecione um caso piloto de
            alto impacto social e implemente o ecossistema de dados e IA com
            métricas claras. A cooperação contínua entre poder judiciário e
            advocacia transforma a experiência jurídica e amplia o acesso à
            justiça.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:inovacao@justica.gov.br"
              className="inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
            >
              Agendar Workshop de Co-criação
            </a>
            <a
              href="https://www.cnj.jus.br"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-full border border-white/60 px-6 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
            >
              Consultar Diretrizes CNJ
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
