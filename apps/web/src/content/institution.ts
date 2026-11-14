import panorama from "../assets/institutional/panorama.jpg";
import isometric from "../assets/institutional/isometrica.jpg";
import front from "../assets/institutional/frontal.jpg";
import side from "../assets/institutional/lateral.jpg";
import track from "../assets/institutional/pista.jpg";

export const vehicleImages = [
  {
    label: "Isométrica",
    src: isometric,
    width: 1440,
    height: 810,
    alt: "Render isométrico do Baja cinza e azul",
  },
  {
    label: "Frontal",
    src: front,
    width: 1440,
    height: 810,
    alt: "Render frontal com rodas e suspensão visíveis",
  },
  {
    label: "Lateral",
    src: side,
    width: 1440,
    height: 810,
    alt: "Render do perfil lateral do Baja cinza e azul",
  },
  {
    label: "Em pista",
    src: track,
    width: 1018,
    height: 573,
    alt: "Render em três quartos do Baja cinza e azul sobre pista pavimentada",
  },
  {
    label: "Em terreno aberto",
    src: panorama,
    width: 1280,
    height: 586,
    alt: "Render do Baja azul e laranja em terreno aberto",
  },
] as const;

// Organizational structure v0.3, summarized in docs/Organogram/organizational-structure.md.
export const organization = [
  {
    name: "Orientação",
    description: "Professores oferecem apoio educacional, técnico e institucional.",
  },
  {
    name: "Capitania",
    description: "Liderança executiva e representação institucional.",
    units: ["Capitão", "Vice-Capitão"],
  },
  {
    name: "Conselho Estratégico",
    description: "Aconselhamento e continuidade do conhecimento da equipe.",
  },
  {
    name: "Gestão e Marketing",
    description: "Pessoas, finanças, logística, planejamento e comunicação.",
    units: ["Gestão", "Marketing"],
  },
  {
    name: "Engenharia",
    description: "Desenvolvimento do veículo e integração dos sistemas.",
    units: [
      "Freio",
      "Powertrain",
      "Eletrônica",
      "Suspensão e Direção",
      "Cálculo Estrutural",
      "Design e Ergonomia",
    ],
  },
] as const;

export const sponsorTiers = ["Diamante", "Ouro", "Prata", "Apoio"] as const;
export type Sponsor = {
  tier: (typeof sponsorTiers)[number];
  name: string;
  logo: string;
  description?: string;
  url?: string;
};
export const sponsors: readonly Sponsor[] = [];

export const automotiveTiers = [
  {
    id: "diamond",
    label: "Diamante",
    brands: [
      { id: "ford", name: "Ford", url: "https://www.ford.com.br/" },
      {
        id: "mitsubishi",
        name: "Mitsubishi Motors",
        url: "https://www.mitsubishimotors.com.br/",
      },
    ],
  },
  {
    id: "gold",
    label: "Ouro",
    brands: [
      { id: "nissan", name: "Nissan", url: "https://www.nissan.com.br/" },
      { id: "toyota", name: "Toyota", url: "https://www.toyota.com.br/" },
      { id: "jeep", name: "Jeep", url: "https://www.jeep.com.br/" },
    ],
  },
  {
    id: "silver",
    label: "Prata",
    brands: [
      { id: "volkswagen", name: "Volkswagen", url: "https://www.vw.com.br/" },
      { id: "chevrolet", name: "Chevrolet", url: "https://www.chevrolet.com.br/" },
      { id: "honda", name: "Honda", url: "https://www.honda.com.br/automoveis" },
    ],
  },
  {
    id: "bronze",
    label: "Bronze",
    brands: [
      { id: "hyundai", name: "Hyundai", url: "https://www.hyundai.com.br/" },
      { id: "renault", name: "Renault", url: "https://www.renault.com.br/" },
      { id: "fiat", name: "Fiat", url: "https://www.fiat.com.br/" },
      { id: "bmw", name: "BMW", url: "https://www.bmw.com.br/" },
    ],
  },
] as const;

type Selection =
  | { status: "closed"; guidance?: { label: string; url: string } }
  | {
      status: "open";
      deadline: string;
      noticeUrl: string;
      applicationUrl?: string;
      schedule: readonly { date: string; label: string }[];
    };
export const selection: Selection = { status: "closed" } as Selection;

export const newsCategories = [
  "Competições",
  "Técnico / Oficina",
  "Eventos",
  "Vida na Equipe",
] as const;
export type Article = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  category: (typeof newsCategories)[number];
  image: { src: string; alt: string };
  paragraphs: readonly string[];
};
export const articles: readonly Article[] = [];

export const support: {
  destination?: string;
  pix?: string;
  qr?: string;
  links: readonly { label: string; url: string }[];
  supporters: readonly string[];
} = { links: [], supporters: [] };

export const officialContact: {
  commercialEmail?: string;
  links: readonly { label: string; url: string }[];
} = { links: [] };

export const portalNavigation = [
  ["/", "Home"],
  ["/sobre", "Sobre nós"],
  ["/carros", "Carros"],
  ["/patrocinadores", "Patrocinadores"],
  ["/blog", "Blog"],
  ["/processo-seletivo", "Processo seletivo"],
] as const;
