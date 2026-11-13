// Provisional editorial content. Replace only with team-approved information.
// Empty collections intentionally prevent fabricated achievements or partners.
export const institutionalContent = {
  history: [] as { year: string; title: string; description: string }[],
  achievements: [] as { event: string; result: string; year: string }[],
  subsystems: [
    {
      name: "Cálculo Estrutural",
      point: [326, 170] as const,
      relationship:
        "Recebe os esforços dos demais sistemas e conecta os pontos de fixação.",
      label: "A base do conjunto",
      description:
        "O chassi conecta os sistemas e define a estrutura do veículo.",
    },
    {
      name: "Suspensão e Direção",
      point: [204, 242] as const,
      relationship:
        "Relaciona as rodas à estrutura e traduz os comandos do piloto em trajetória.",
      label: "Controle no terreno",
      description:
        "Geometria, contato com o solo e comportamento nas mudanças de direção.",
    },
    {
      name: "Powertrain",
      point: [468, 218] as const,
      relationship:
        "Integra transmissão e rodas para transformar torque em deslocamento.",
      label: "Energia em movimento",
      description:
        "O caminho da potência, da geração de torque à transmissão para as rodas.",
    },
    {
      name: "Freio",
      point: [145, 263] as const,
      relationship:
        "Trabalha com pneus e distribuição de esforços para controlar a desaceleração.",
      label: "Desaceleração e controle",
      description:
        "O sistema responsável por reduzir a velocidade e imobilizar o veículo.",
    },
    {
      name: "Eletrônica",
      point: [371, 230] as const,
      relationship:
        "Organiza alimentação e conexões em diálogo com os outros componentes.",
      label: "Conexões essenciais",
      description:
        "Circuitos e conexões que integram os componentes elétricos do projeto.",
    },
    {
      name: "Design e Ergonomia",
      point: [340, 194] as const,
      relationship:
        "Conecta postura, alcance dos comandos e espaço disponível na estrutura.",
      label: "A relação com o piloto",
      description:
        "Posicionamento, comandos e interação entre pessoa e máquina.",
    },
  ],
};
