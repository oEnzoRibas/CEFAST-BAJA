export type OrgNode = {
  id: string;
  label: string;
  x: number;
  y: number;
  kind: string;
  description: string;
  parent?: string;
  relation?: "leadership" | "advice";
};
const departments = [
  "Gestão",
  "Marketing",
  "Freio",
  "Powertrain",
  "Eletrônica",
  "Suspensão e Direção",
  "Cálculo Estrutural",
  "Design e Ergonomia",
];
export const nodes: OrgNode[] = [
  {
    id: "captain",
    label: "Capitão",
    x: 760,
    y: 40,
    kind: "Capitania",
    description: "Liderança executiva e representação institucional. Fonte O2/O3.",
  },
  {
    id: "vice",
    label: "Vice-Capitão",
    x: 760,
    y: 200,
    parent: "captain",
    relation: "leadership",
    kind: "Capitania",
    description: "Integra a operação e as oito lideranças. Fonte O3.",
  },
  {
    id: "advisors",
    label: "Orientação",
    x: 440,
    y: 40,
    parent: "captain",
    relation: "advice",
    kind: "Apoio",
    description:
      "Professores oferecem apoio educacional, técnico e institucional. Fonte O1/O4.",
  },
  {
    id: "council",
    label: "Conselho Estratégico",
    x: 1080,
    y: 40,
    parent: "captain",
    relation: "advice",
    kind: "Consultivo",
    description:
      "Aconselhamento e continuidade do conhecimento. Não representa dupla subordinação. Fonte O1/O4.",
  },
  ...departments.flatMap((name, i) => [
    {
      id: `unit-${i}`,
      label: name,
      x: 40 + i * 240,
      y: 380,
      parent: "vice",
      relation: "leadership" as const,
      kind: i < 2 ? "Gestão e Marketing" : "Engenharia",
      description: `Liderança de ${name}, vinculada ao Vice-Capitão na estrutura operacional O3. A descrição de funções segue O1/O2.`,
    },
    {
      id: `members-${i}`,
      label: "Membros e trainees",
      x: 40 + i * 240,
      y: 550,
      parent: `unit-${i}`,
      relation: "leadership" as const,
      kind: name,
      description:
        "Membros executam atividades e compartilham conhecimento; trainees aprendem com apoio da equipe. Titulares e retratos ainda não foram disponibilizados.",
    },
  ]),
];
