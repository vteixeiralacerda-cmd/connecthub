export type EventStatus = "upcoming" | "live" | "past";

export type EventType = "Tech Talk" | "Workshop" | "Networking" | "Conferência";

export interface EventOrganizer {
  name: string;
  role: string;
}

export interface EventItem {
  id: string;
  title: string;
  type: EventType;
  status: EventStatus;
  startsAt: string;
  endsAt: string;
  location: string;
  isOnline: boolean;
  organizer: EventOrganizer;
  attendees: number;
  maxAttendees: number;
  price: number;
  gradient: string;
  description: string;
  highlights?: string[];
}

const HOUR = 3_600_000;
const DAY = 24 * HOUR;
const NOW = Date.now();

function iso(offsetMs: number): string {
  return new Date(NOW + offsetMs).toISOString();
}

export const EVENTS: EventItem[] = [
  {
    id: "ev-001",
    title: "Tech Talk: IA Generativa na Prática",
    type: "Tech Talk",
    status: "upcoming",
    startsAt: iso(2 * DAY + 3 * HOUR),
    endsAt: iso(2 * DAY + 4.5 * HOUR),
    location: "Online · Transmissão ao vivo",
    isOnline: true,
    organizer: { name: "Ricardo Menezes", role: "Tech Lead · Comunidade React Brasil" },
    attendees: 187,
    maxAttendees: 300,
    price: 0,
    gradient: "from-brand-500 via-blue-600 to-indigo-600",
    description:
      "Um mergulho prático em IA generativa para times de produto e engenharia. Vamos construir juntos um assistente com RAG do zero, discutir custos de inferência, limitações dos modelos atuais e como medir qualidade de respostas. Ao final, sessão aberta de perguntas com a comunidade.",
    highlights: [
      "Arquitetura de RAG explicada sem enrolação",
      "Comparativo entre os principais modelos do mercado",
      "Boas práticas de prompt e avaliação de respostas",
      "Sessão de perguntas ao vivo",
    ],
  },
  {
    id: "ev-002",
    title: "Workshop: Design Systems de Ponta a Ponta",
    type: "Workshop",
    status: "upcoming",
    startsAt: iso(6 * DAY - 4 * HOUR),
    endsAt: iso(6 * DAY + 3 * HOUR),
    location: "São Paulo, SP · Espaço Fintech Paulista",
    isOnline: false,
    organizer: { name: "Carla Nogueira", role: "Product Designer · Conta Azul" },
    attendees: 64,
    maxAttendees: 80,
    price: 89.9,
    gradient: "from-violet-500 via-purple-500 to-fuchsia-500",
    description:
      "Workshop mão na massa sobre construção e governança de design systems. Do audit de componentes à documentação no Figma e à adoção pelos times de engenharia. Traga seu notebook: vamos criar tokens, variantes e uma biblioteca funcional durante o encontro.",
    highlights: [
      "Audit e inventário de componentes",
      "Tokens semânticos e temas claro/escuro",
      "Documentação que o time realmente usa",
      "Estratégias de adoção e governança",
    ],
  },
  {
    id: "ev-003",
    title: "Networking Freelancers SP — Edição Agosto",
    type: "Networking",
    status: "live",
    startsAt: iso(-2 * HOUR),
    endsAt: iso(1 * HOUR),
    location: "São Paulo, SP · WeWork Avenida Paulista",
    isOnline: false,
    organizer: { name: "Marcela Duarte", role: "Coordenadora · Freelancers Unidos" },
    attendees: 92,
    maxAttendees: 120,
    price: 0,
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    description:
      "Encontro presencial mensal para freelancers de todas as áreas trocarem contatos, experiências e oportunidades. Rodadas rápidas de apresentação, quadro de colaborações e happy hour no final. Chegue cedo: as vagas costumam esgotar.",
  },
  {
    id: "ev-004",
    title: "Frontend Conf Brasil 2026",
    type: "Conferência",
    status: "upcoming",
    startsAt: iso(15 * DAY),
    endsAt: iso(15 * DAY + 9 * HOUR),
    location: "Rio de Janeiro, RJ · Riocentro",
    isOnline: false,
    organizer: { name: "Comissão Frontend BR", role: "Organização oficial do evento" },
    attendees: 1240,
    maxAttendees: 2000,
    price: 349.9,
    gradient: "from-cyan-500 via-sky-500 to-blue-600",
    description:
      "A maior conferência de front-end do país retorna ao Rio de Janeiro com três trilhas simultâneas, 24 palestrantes nacionais e internacionais, workshops imersivos e espaço de networking com empresas contratantes. Inclui almoço e kit exclusivo.",
    highlights: [
      "3 trilhas: Engenharia, Produto e Carreira",
      "24 palestrantes nacionais e internacionais",
      "Workshops imersivos de meio período",
      "Espaço de recrutamento com 30+ empresas",
    ],
  },
  {
    id: "ev-005",
    title: "Meetup React SP #48 — Server Components na Prática",
    type: "Tech Talk",
    status: "past",
    startsAt: iso(-12 * DAY),
    endsAt: iso(-12 * DAY + 3 * HOUR),
    location: "Online · Transmissão ao vivo",
    isOnline: true,
    organizer: { name: "Thiago Ramalho", role: "Front-end Engineer · Stone" },
    attendees: 214,
    maxAttendees: 250,
    price: 0,
    gradient: "from-rose-500 via-pink-500 to-fuchsia-600",
    description:
      "Na edição #48 do maior meetup de React do país, exploramos React Server Components em aplicações reais: streaming, cache, data fetching e armadilhas de migração. Gravação disponível para quem se inscreveu.",
  },
  {
    id: "ev-006",
    title: "Workshop: Precificação para Freelancers",
    type: "Workshop",
    status: "past",
    startsAt: iso(-26 * DAY),
    endsAt: iso(-26 * DAY + 4 * HOUR),
    location: "Online · Transmissão ao vivo",
    isOnline: true,
    organizer: { name: "Marcos Vinícius Lima", role: "Consultor Financeiro Independente" },
    attendees: 58,
    maxAttendees: 60,
    price: 49.9,
    gradient: "from-amber-500 via-orange-500 to-rose-500",
    description:
      "Como sair da hora técnica e passar a precificar por valor. Neste workshop calculamos juntos seu custo real, margem ideal e montamos uma tabela de preços defensável para propostas. Incluía planilha modelo e revisão de proposta individual.",
  },
];

export const ATTENDEE_NAMES: string[] = [
  "Ana Beatriz Rocha",
  "Bruno Cardoso",
  "Carla Nogueira",
  "Diego Fontes",
  "Eduarda Martins",
  "Felipe Barbosa",
  "Gabriela Torres",
  "Henrique Dias",
  "Isabela Freitas",
  "João Pedro Alves",
];

export function getEventById(id: string): EventItem | undefined {
  return EVENTS.find((event) => event.id === id);
}

export function getRelatedEvents(event: EventItem, count = 3): EventItem[] {
  const target = new Date(event.startsAt).getTime();
  return EVENTS.filter((item) => item.id !== event.id)
    .sort(
      (a, b) =>
        Math.abs(new Date(a.startsAt).getTime() - target) -
        Math.abs(new Date(b.startsAt).getTime() - target)
    )
    .slice(0, count);
}
