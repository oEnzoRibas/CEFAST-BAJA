export const leadership = {
  command: [
    {
      label: "Capitão",
      description:
        "Representa a equipe e conduz a estratégia, o orçamento e as decisões executivas.",
    },
    {
      label: "Vice-Capitão",
      description:
        "Coordena as oito lideranças, integra a operação e substitui o Capitão quando necessário.",
    },
  ],
  advice: [
    {
      id: "advisors",
      label: "Orientação",
      description: "Apoio educacional, técnico e institucional dos professores.",
    },
    {
      id: "council",
      label: "Conselho Estratégico",
      description: "Aconselhamento e continuidade do conhecimento da equipe.",
    },
  ],
};

export type Responsibility = { name: string; description: string };
type Front = Responsibility & { support?: Responsibility[] };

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
      "Aprendem as rotinas da equipe e contribuem com atividades práticas sob orientação.",
  },
];

export const sharedSupport: Responsibility[] = [
  { name: "Produção", description: "Planeja e acompanha a fabricação do protótipo." },
  {
    name: "Oficina",
    description:
      "Organiza o espaço de trabalho, as ferramentas e as rotinas de segurança.",
  },
  { name: "Escritório", description: "Cuida do espaço e dos recursos administrativos." },
];

export const units: { label: string; fronts: Front[] }[] = [
  {
    label: "Gestão e Marketing",
    fronts: [
      {
        name: "Gestão",
        description: "Cuida de pessoas, finanças, logística e planejamento.",
        support: [
          {
            name: "Gestão de Pessoas",
            description: "Seleção, formação e acompanhamento dos integrantes.",
          },
          { name: "Financeiro", description: "Orçamento e prestação de contas." },
          { name: "Logística", description: "Estoque e almoxarifado." },
          {
            name: "Conhecimento",
            description: "Documentação e retenção do conhecimento da equipe.",
          },
          { name: "Identidade", description: "Marca e cultura da equipe." },
          { name: "Planejamento", description: "Coordenação dos cronogramas da equipe." },
        ],
      },
      {
        name: "Marketing",
        description:
          "Cuida da comunicação, da marca e do relacionamento com patrocinadores.",
        support: [
          {
            name: "Redes Sociais",
            description: "Conteúdo e gestão dos canais da equipe.",
          },
          { name: "Site", description: "Manutenção e atualização do portal." },
          { name: "Venda", description: "Produtos promocionais e gestão comercial." },
        ],
      },
    ],
  },
  {
    label: "Engenharia",
    fronts: [
      { name: "Freio", description: "Projeta e mantém o sistema de frenagem." },
      { name: "Powertrain", description: "Desenvolve a motorização e a transmissão." },
      {
        name: "Eletrônica",
        description: "Desenvolve a instrumentação, o chicote e a telemetria.",
      },
      {
        name: "Suspensão e Direção",
        description:
          "Desenvolve a geometria da suspensão e da direção e estuda o comportamento dinâmico.",
      },
      {
        name: "Cálculo Estrutural",
        description: "Projeta, fabrica e verifica a estrutura do Baja.",
        support: [
          {
            name: "Projeto",
            description: "Cronograma de engenharia e documentação técnica.",
          },
        ],
      },
      {
        name: "Design e Ergonomia",
        description:
          "Desenvolve a carenagem e estuda a interação entre piloto e veículo.",
        support: [
          {
            name: "Produto",
            description: "Estudos de público e avaliação do protótipo como produto.",
          },
        ],
      },
    ],
  },
];
