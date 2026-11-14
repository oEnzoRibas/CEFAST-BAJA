export function frontAnchor(name: string) {
  return `frente-${name
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replaceAll(" ", "-")}`;
}

export const leadership = {
  command: [
    {
      label: "Capitão",
      description:
        "Representa a equipe perante o CEFET-MG, a SAE BRASIL e os patrocinadores. Conduz o orçamento geral e o planejamento estratégico.",
    },
    {
      label: "Vice-Capitão",
      description:
        "Coordena as oito lideranças, integra os subsistemas no CAD do veículo e acompanha o cronograma diário e a logística da oficina e do escritório. Substitui o Capitão quando necessário.",
    },
  ],
  advice: [
    {
      id: "advisors",
      label: "Orientação",
      description:
        "Professores orientadores apoiam a formação dos integrantes e as decisões técnicas, institucionais e de longo prazo.",
    },
    {
      id: "council",
      label: "Conselho Estratégico",
      description:
        "Integrantes experientes aconselham a Capitania, apoiam a gestão de crises e ajudam a preservar o conhecimento da equipe.",
    },
  ],
};

export type Responsibility = { name: string; description: string };
type Front = Responsibility & {
  roles: { lead: string; members: string; trainees: string };
  support?: Responsibility[];
};

export const participation: Responsibility[] = [
  {
    name: "Liderança",
    description:
      "Planeja o trabalho da frente, orienta a equipe e acompanha as entregas.",
  },
  {
    name: "Membros efetivos",
    description: "Executam as atividades da frente e orientam os trainees.",
  },
  {
    name: "Trainees",
    description:
      "Ingressam pelo processo seletivo, passam por formação prática acompanhada e apresentam o Trabalho de Conclusão de Trainee (TCT).",
  },
];

export const sharedSupport: Responsibility[] = [
  {
    name: "Produção",
    description:
      "Coordena o Planejamento e Controle da Produção (PCP) e distribui as atividades de fabricação e montagem.",
  },
  {
    name: "Oficina",
    description:
      "Organiza o espaço e as ferramentas pelo 5S, cuida da segurança e presta contas do estoque à Logística.",
  },
  {
    name: "Escritório",
    description:
      "Cuida do espaço e dos recursos administrativos pelo 5S e presta contas do estoque à Logística.",
  },
];

export const advisoryResponsibilities: Responsibility[] = [
  {
    name: "Oficina",
    description:
      "Acompanha o 5S, a manutenção preventiva das máquinas e as normas de segurança e uso de EPIs.",
  },
  {
    name: "Produto",
    description:
      "Avalia conformidade com o regulamento SAE BRASIL, ergonomia, manutenção em box e relatórios de testes.",
  },
  {
    name: "Projeto",
    description:
      "Audita interfaces do CAD e valida memoriais de cálculo e simulações antes da fabricação.",
  },
  {
    name: "Produção",
    description: "Acompanha usinagem, corte, solda e montagem conforme os prazos do PCP.",
  },
];

export const units: { label: string; fronts: Front[] }[] = [
  {
    label: "Gestão e Marketing",
    fronts: [
      {
        name: "Gestão",
        description: "Cuida de pessoas, finanças, logística e planejamento.",
        roles: {
          lead: "Acompanha as entregas administrativas e o planejamento da frente.",
          members: "Apoiam as rotinas de pessoas, assiduidade e organização da equipe.",
          trainees: "Aprendem as rotinas administrativas e apoiam atividades da frente.",
        },
        support: [
          {
            name: "Gestão de Pessoas",
            description:
              "Conduz seleção, capacitação, acompanhamento de desempenho, assiduidade e plano de carreira.",
          },
          {
            name: "Financeiro",
            description:
              "Controla o caixa e o patrimônio, presta contas e prioriza compras com a Capitania.",
          },
          {
            name: "Logística",
            description:
              "Cataloga materiais, registra entradas, saídas e quebras e encaminha pedidos de compra ao Financeiro.",
          },
          {
            name: "Conhecimento",
            description:
              "Reúne a documentação técnica, organiza os arquivos e mantém modelos de atas, relatórios e procedimentos.",
          },
          { name: "Identidade", description: "Marca e cultura da equipe." },
          {
            name: "Planejamento",
            description:
              "Coordena os planos bienal, semestral e mensal com o calendário acadêmico e de competições.",
          },
        ],
      },
      {
        name: "Marketing",
        description:
          "Cuida da comunicação, da marca e do relacionamento com patrocinadores.",
        roles: {
          lead: "Acompanha as entregas de comunicação, imagem institucional e captação.",
          members:
            "Produzem peças de comunicação e apoiam os canais e o relacionamento com patrocinadores.",
          trainees: "Apoiam campanhas e pesquisas de mercado sob orientação.",
        },
        support: [
          {
            name: "Redes Sociais",
            description: "Conteúdo e gestão dos canais da equipe.",
          },
          { name: "Site", description: "Manutenção e atualização do portal." },
          {
            name: "Venda",
            description:
              "Desenvolve produtos oficiais com Identidade e coordena preços e estoque comercial com Financeiro.",
          },
        ],
      },
    ],
  },
  {
    label: "Engenharia",
    fronts: [
      {
        name: "Freio",
        description: "Projeta e mantém o sistema de frenagem.",
        roles: {
          lead: "Coordena as entregas de dimensionamento de discos, pinças e linhas de pressão.",
          members:
            "Dimensionam e fabricam componentes, registram procedimentos e conduzem testes de pista.",
          trainees:
            "Estudam o regulamento SAE BRASIL e apoiam as rotinas da oficina de freios.",
        },
      },
      {
        name: "Powertrain",
        description: "Desenvolve a motorização e a transmissão.",
        roles: {
          lead: "Coordena as entregas de motorização, transmissão, CVT e tração.",
          members:
            "Modelam, simulam, usinam e montam componentes e realizam testes de bancada e pista.",
          trainees: "Apoiam a manutenção e a montagem de motores e transmissão.",
        },
      },
      {
        name: "Eletrônica",
        description: "Desenvolve a instrumentação, o chicote e a telemetria.",
        roles: {
          lead: "Coordena as entregas de telemetria, chicote, painel e sensores.",
          members:
            "Confeccionam chicotes, calibram sensores e desenvolvem placas e instrumentação.",
          trainees: "Apoiam a passagem de fiação e os testes de sensores.",
        },
      },
      {
        name: "Suspensão e Direção",
        description:
          "Desenvolve a geometria da suspensão e da direção e estuda o comportamento dinâmico.",
        roles: {
          lead: "Coordena as entregas de geometria, amortecimento, direção e dinâmica lateral.",
          members:
            "Modelam os sistemas, fabricam componentes, montam amortecedores e realizam testes dinâmicos.",
          trainees: "Apoiam a montagem e as medições de geometria da suspensão.",
        },
      },
      {
        name: "Cálculo Estrutural",
        description: "Projeta, fabrica e verifica a estrutura do Baja.",
        roles: {
          lead: "Coordena o projeto do chassi tubular, as análises estruturais e as entregas de segurança.",
          members:
            "Simulam esforços, fabricam e soldam o chassi, ensaiam a rigidez e documentam a segurança.",
          trainees:
            "Apoiam o preparo dos tubos do chassi e aprendem os fundamentos de CAD e FEA.",
        },
        support: [
          {
            name: "Projeto",
            description:
              "Elabora o cronograma técnico com Planejamento, administra o versionamento e repassa a documentação a Conhecimento.",
          },
        ],
      },
      {
        name: "Design e Ergonomia",
        description:
          "Desenvolve a carenagem e estuda a interação entre piloto e veículo.",
        roles: {
          lead: "Organiza as entregas de carenagem e ergonomia da frente.",
          members:
            "Contribuem com o desenvolvimento da carenagem e da habitabilidade do piloto.",
          trainees: "Acompanham as atividades de design e ergonomia sob orientação.",
        },
        support: [
          {
            name: "Produto",
            description:
              "Estuda o mercado, o público-alvo e os protótipos concorrentes e avalia o veículo como produto.",
          },
        ],
      },
    ],
  },
];
