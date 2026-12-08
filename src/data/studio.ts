import type { Award, Service, TeamMember } from "@/lib/types";
import { images } from "./images";

export const contact = {
  address: ["Rua Oscar Freire, 1200", "Jardins, São Paulo, SP", "01426 001"],
  email: "contato@archstudio.com.br",
  phone: "+55 11 3000 0000",
  hours: "Segunda a sexta, das 9h às 18h",
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Pinterest", href: "https://pinterest.com" },
  ],
};

export const navLinks = [
  { to: "/sobre", label: "Sobre" },
  { to: "/projetos", label: "Projetos" },
  { to: "/servicos", label: "Serviços" },
  { to: "/blog", label: "Diário" },
  { to: "/contato", label: "Contato" },
];

export const services: Service[] = [
  {
    number: "01",
    title: "Projeto Arquitetônico",
    description:
      "Do estudo de viabilidade ao projeto executivo, desenvolvemos residências, edifícios corporativos e espaços culturais com rigor técnico e atenção ao lugar. Cada projeto começa com escuta e termina com uma obra que pertence ao seu contexto.",
    deliverables: ["Estudo preliminar", "Anteprojeto", "Projeto legal", "Projeto executivo", "Acompanhamento de obra"],
  },
  {
    number: "02",
    title: "Arquitetura de Interiores",
    description:
      "Interiores pensados como extensão da arquitetura. Desenhamos layouts, marcenaria, iluminação e curadoria de mobiliário para criar ambientes coesos, confortáveis e duradouros.",
    deliverables: ["Layout e fluxos", "Marcenaria sob medida", "Projeto luminotécnico", "Curadoria de mobiliário e arte"],
  },
  {
    number: "03",
    title: "Consultoria",
    description:
      "Apoio estratégico para incorporadoras, empresas e particulares em fases críticas: aquisição de terrenos, estudos de massa, revisão de projetos e definição de diretrizes de qualidade.",
    deliverables: ["Estudo de viabilidade", "Análise de terreno", "Revisão de projetos", "Diretrizes de design"],
  },
  {
    number: "04",
    title: "Reforma e Retrofit",
    description:
      "Transformamos edifícios e apartamentos existentes respeitando sua história. Requalificamos estruturas, atualizamos instalações e recuperamos a luz e a fluidez dos espaços.",
    deliverables: ["Levantamento cadastral", "Diagnóstico técnico", "Projeto de intervenção", "Gestão de obra"],
  },
  {
    number: "05",
    title: "Paisagismo",
    description:
      "Projetos de paisagem que conversam com a arquitetura e com o clima local. Priorizamos espécies nativas, baixa manutenção e jardins que mudam com as estações.",
    deliverables: ["Plano de massas vegetais", "Especificação de espécies", "Irrigação", "Iluminação de jardim"],
  },
];

export const team: TeamMember[] = [
  { name: "Helena Moraes", role: "Sócia fundadora", photo: { src: images.team4, alt: "Retrato de Helena Moraes", orientation: "portrait" } },
  { name: "Rafael Duarte", role: "Sócio fundador", photo: { src: images.team1, alt: "Retrato de Rafael Duarte", orientation: "portrait" } },
  { name: "Marina Costa", role: "Diretora de interiores", photo: { src: images.team2, alt: "Retrato de Marina Costa", orientation: "portrait" } },
  { name: "Tomás Ribeiro", role: "Arquiteto associado", photo: { src: images.team3, alt: "Retrato de Tomás Ribeiro", orientation: "portrait" } },
  { name: "Lucas Andrade", role: "Coordenador de projetos", photo: { src: images.team5, alt: "Retrato de Lucas Andrade", orientation: "portrait" } },
  { name: "Clara Nunes", role: "Paisagista", photo: { src: images.team6, alt: "Retrato de Clara Nunes", orientation: "portrait" } },
];

export const values = [
  { title: "Contenção", text: "Fazer apenas o necessário, e fazê-lo muito bem. O luxo está naquilo que escolhemos não acrescentar." },
  { title: "Lugar", text: "Cada projeto responde ao clima, à topografia e à cultura de onde está. Não existe solução genérica." },
  { title: "Permanência", text: "Desenhamos para durar décadas, com materiais honestos que envelhecem com dignidade." },
  { title: "Escuta", text: "Arquitetura é uma conversa. Os melhores projetos nascem de perguntas, não de respostas prontas." },
];

export const awards: Award[] = [
  { year: 2026, title: "Prêmio IAB SP", project: "Pavilhão Luz" },
  { year: 2025, title: "ArchDaily Building of the Year, finalista", project: "Casa do Vale" },
  { year: 2025, title: "Bienal de Arquitetura de São Paulo", project: "Biblioteca Horizonte" },
  { year: 2024, title: "Prêmio Casa Vogue Design", project: "Apartamento Jardins" },
  { year: 2023, title: "Dezeen Awards, menção honrosa", project: "Casa Areia" },
  { year: 2022, title: "Prêmio Saint Gobain de Arquitetura", project: "Sede Terra" },
];

export const clients = [
  "Instituto Luz de Arte",
  "Aurora Empreendimentos",
  "Terra Agro",
  "Prefeitura de Porto Alegre",
  "Grupo Lumen",
  "Fundação Vértice",
  "Hotel Maré Alta",
  "Banco Horizonte",
];
