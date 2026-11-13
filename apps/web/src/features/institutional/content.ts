// Provisional editorial content. Replace only with team-approved information.
// Empty collections intentionally prevent fabricated achievements or partners.
export const institutionalContent = {
  name: "CEFAST Baja",
  notice: "Site em construção · conteúdo institucional em preparação",
  about:
    "Um espaço para conhecer a CEFAST Baja, acompanhar sua trajetória e explorar a engenharia por trás de um projeto off-road.",
  history: [] as { year: string; title: string; description: string }[],
  sponsors: [] as { name: string; url: string }[],
  achievements: [] as { event: string; result: string; year: string }[],
  contact: null as { email: string; instagramUrl?: string } | null,
  subsystems: [
    {
      name: "Estrutura",
      label: "A base do conjunto",
      description:
        "O chassi conecta os sistemas e define a estrutura do veículo.",
    },
    {
      name: "Suspensão e direção",
      label: "Controle no terreno",
      description:
        "Geometria, contato com o solo e comportamento nas mudanças de direção.",
    },
    {
      name: "Powertrain",
      label: "Energia em movimento",
      description:
        "O caminho da potência, da geração de torque à transmissão para as rodas.",
    },
    {
      name: "Freios",
      label: "Desaceleração e controle",
      description:
        "O sistema responsável por reduzir a velocidade e imobilizar o veículo.",
    },
    {
      name: "Elétrica",
      label: "Conexões essenciais",
      description:
        "Circuitos e conexões que integram os componentes elétricos do projeto.",
    },
    {
      name: "Ergonomia",
      label: "A relação com o piloto",
      description:
        "Posicionamento, comandos e interação entre pessoa e máquina.",
    },
  ],
};

export const navigation = [
  ["inicio", "Início"],
  ["equipe", "Equipe"],
  ["historia", "História"],
  ["veiculo", "Veículo"],
  ["subsistemas", "Subsistemas"],
  ["patrocinadores", "Parceiros"],
  ["conquistas", "Conquistas"],
  ["contato", "Contato"],
] as const;
