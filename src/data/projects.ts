import type { Project, ProjectCategory } from "@/lib/types";
import { images } from "./images";

export const categories: ProjectCategory[] = ["Residencial", "Comercial", "Cultural", "Interiores"];

export const projects: Project[] = [
  {
    slug: "casa-do-vale",
    name: "Casa do Vale",
    category: "Residencial",
    year: 2025,
    location: "Nova Lima, MG",
    area: "620 m²",
    client: "Família Andrade",
    summary: "Uma residência que se acomoda na encosta e abre a casa inteira para o vale.",
    description: [
      "A Casa do Vale nasce de um gesto simples: deitar a casa sobre o terreno em vez de impor a ela uma plataforma. Três volumes de concreto aparente acompanham a topografia e se conectam por uma galeria envidraçada que funciona como espinha da casa.",
      "A sala principal é um grande vão livre de dezoito metros, protegido por um beiral profundo que controla o sol da tarde. Materiais crus, como concreto, madeira de demolição e pedra local, envelhecem junto com a paisagem e dispensam acabamentos supérfluos.",
      "O programa íntimo ocupa o volume mais alto, voltado para a mata, enquanto a área social se debruça sobre o vale. O resultado é uma casa silenciosa, que muda de caráter ao longo do dia conforme a luz atravessa os pátios.",
    ],
    cover: { src: images.modernHouse, alt: "Residência contemporânea em concreto e vidro com grandes aberturas para o jardim", orientation: "landscape" },
    gallery: [
      { src: images.houseGarden, alt: "Fachada lateral da casa com jardim de gramíneas", orientation: "landscape" },
      { src: images.interiorLiving, alt: "Sala de estar com pé direito duplo e luz natural", orientation: "portrait" },
      { src: images.interiorKitchen, alt: "Cozinha integrada em tons claros com bancada de pedra", orientation: "landscape" },
      { src: images.modernHouseNight, alt: "Vista noturna da residência iluminada", orientation: "landscape" },
    ],
    featured: true,
  },
  {
    slug: "pavilhao-luz",
    name: "Pavilhão Luz",
    category: "Cultural",
    year: 2024,
    location: "São Paulo, SP",
    area: "1.850 m²",
    client: "Instituto Luz de Arte",
    summary: "Espaço expositivo onde a luz natural é o principal material de projeto.",
    description: [
      "O Pavilhão Luz foi concebido como uma caixa de luz controlada. A cobertura em sheds orientados para o sul distribui iluminação difusa por todas as galerias, reduzindo a dependência de luz artificial durante o dia.",
      "As paredes de concreto branco, sem rodapés ou juntas aparentes, desaparecem para dar protagonismo às obras. Um percurso contínuo em rampa conecta os três níveis e oferece aberturas pontuais para a cidade, que funcionam como pausas no circuito expositivo.",
      "No térreo, um foyer permeável estende a calçada para dentro do edifício, convidando quem passa a entrar sem precisar de motivo.",
    ],
    cover: { src: images.concreteCurve, alt: "Volume curvo em concreto branco contra o céu", orientation: "portrait" },
    gallery: [
      { src: images.gallerySpace, alt: "Galeria ampla com iluminação zenital", orientation: "landscape" },
      { src: images.concreteStairs, alt: "Escada escultural em concreto aparente", orientation: "portrait" },
      { src: images.archDetail, alt: "Detalhe de fachada com ritmo de brises verticais", orientation: "landscape" },
    ],
    featured: true,
  },
  {
    slug: "edificio-aurora",
    name: "Edifício Aurora",
    category: "Comercial",
    year: 2024,
    location: "Curitiba, PR",
    area: "12.400 m²",
    client: "Aurora Empreendimentos",
    summary: "Torre corporativa com fachada em brises que filtram o sol e desenham a luz interna.",
    description: [
      "O Edifício Aurora responde ao clima de Curitiba com uma pele dupla: uma camada de vidro de alto desempenho protegida por brises verticais em alumínio anodizado bronze, cuja densidade varia conforme a orientação solar.",
      "As lajes livres de pilares internos permitem layouts flexíveis, e um núcleo de serviços deslocado para a face oeste libera as melhores vistas para os espaços de trabalho.",
      "No térreo, uma praça coberta com árvores nativas conecta duas ruas e devolve ao bairro um espaço público de permanência.",
    ],
    cover: { src: images.facadeGrid, alt: "Fachada de edifício com malha regular de janelas", orientation: "portrait" },
    gallery: [
      { src: images.buildingLines, alt: "Linhas horizontais da fachada vistas de baixo", orientation: "landscape" },
      { src: images.officeOpen, alt: "Planta livre de escritório com luz natural", orientation: "landscape" },
      { src: images.glassTower, alt: "Torre envidraçada refletindo o céu", orientation: "portrait" },
    ],
    featured: true,
  },
  {
    slug: "apartamento-jardins",
    name: "Apartamento Jardins",
    category: "Interiores",
    year: 2025,
    location: "São Paulo, SP",
    area: "280 m²",
    client: "Privado",
    summary: "Reforma integral que transforma um apartamento dos anos 70 num refúgio sereno.",
    description: [
      "O apartamento original era compartimentado e escuro. A intervenção removeu paredes não estruturais para criar um eixo contínuo entre a sala, a cozinha e a varanda, recuperando a luz que entrava pelas duas fachadas.",
      "Uma paleta restrita, com carvalho natural, linho cru, travertino e cal, cria uma atmosfera quente e silenciosa. O mobiliário foi desenhado sob medida para cada ambiente, com marcenaria que incorpora armazenamento sem interromper a leitura do espaço.",
      "Peças de design brasileiro do século XX, garimpadas junto aos clientes, dialogam com a arquitetura e contam a história de quem vive ali.",
    ],
    cover: { src: images.interiorWarm, alt: "Sala de estar em tons terrosos com sofá de linho", orientation: "landscape" },
    gallery: [
      { src: images.interiorSofa, alt: "Sofá claro com luminária de piso escultural", orientation: "portrait" },
      { src: images.interiorDining, alt: "Sala de jantar com mesa de madeira maciça", orientation: "landscape" },
      { src: images.interiorBath, alt: "Banheiro revestido em pedra natural", orientation: "portrait" },
    ],
    featured: true,
  },
  {
    slug: "casa-areia",
    name: "Casa Areia",
    category: "Residencial",
    year: 2023,
    location: "Trancoso, BA",
    area: "410 m²",
    client: "Privado",
    summary: "Casa de praia em volumes baixos, com varandas profundas e ventilação cruzada.",
    description: [
      "Implantada entre coqueiros, a Casa Areia se organiza em pavilhões independentes ligados por varandas sombreadas. Cada pavilhão tem ventilação cruzada e dispensa ar condicionado durante a maior parte do ano.",
      "A cobertura em madeira e palha sintética faz referência à arquitetura vernacular da região, enquanto os pisos em cimento queimado claro mantêm os ambientes frescos.",
    ],
    cover: { src: images.housePool, alt: "Casa térrea com piscina e varanda sombreada", orientation: "landscape" },
    gallery: [
      { src: images.houseWood, alt: "Volume em madeira com grandes portas de correr", orientation: "landscape" },
      { src: images.interiorPlants, alt: "Interior arejado com plantas e mobiliário natural", orientation: "portrait" },
    ],
  },
  {
    slug: "sede-terra",
    name: "Sede Terra",
    category: "Comercial",
    year: 2023,
    location: "Belo Horizonte, MG",
    area: "3.200 m²",
    client: "Terra Agro",
    summary: "Escritório corporativo que traz a paisagem do cerrado para dentro do ambiente de trabalho.",
    description: [
      "A sede de uma empresa do agronegócio pedia um ambiente de trabalho que refletisse sua relação com a terra. O projeto organiza os andares em torno de um átrio central com jardim de espécies do cerrado.",
      "Painéis de taipa de pilão produzidos com terra do próprio terreno revestem as áreas de convivência, criando um contraponto tátil às superfícies técnicas dos escritórios.",
    ],
    cover: { src: images.officeLight, alt: "Escritório amplo com iluminação natural e mesas de madeira", orientation: "landscape" },
    gallery: [
      { src: images.officeMeeting, alt: "Sala de reunião envidraçada", orientation: "landscape" },
      { src: images.officeDesk, alt: "Estações de trabalho em ambiente aberto", orientation: "portrait" },
    ],
  },
  {
    slug: "biblioteca-horizonte",
    name: "Biblioteca Horizonte",
    category: "Cultural",
    year: 2022,
    location: "Porto Alegre, RS",
    area: "4.600 m²",
    client: "Prefeitura de Porto Alegre",
    summary: "Biblioteca pública pensada como uma praça coberta para leitura e encontro.",
    description: [
      "A Biblioteca Horizonte se apresenta como uma grande laje suspensa sobre o terreno, liberando o térreo para uma praça pública que se estende até o parque vizinho.",
      "No pavimento superior, as estantes formam um labirinto suave, interrompido por pátios de leitura abertos para o céu. A estrutura metálica aparente e os forros em madeira trazem calor e boa acústica aos salões.",
    ],
    cover: { src: images.bwFacade, alt: "Edifício em preto e branco com geometria marcada", orientation: "portrait" },
    gallery: [
      { src: images.stairs, alt: "Escadaria interna com luz rasante", orientation: "portrait" },
      { src: images.buildingSky, alt: "Volume do edifício recortado contra o céu", orientation: "landscape" },
    ],
  },
  {
    slug: "loft-santa-teresa",
    name: "Loft Santa Teresa",
    category: "Interiores",
    year: 2022,
    location: "Rio de Janeiro, RJ",
    area: "160 m²",
    client: "Privado",
    summary: "Antigo galpão convertido em moradia e ateliê para um casal de artistas.",
    description: [
      "O loft preserva as tesouras de madeira e as paredes de tijolo do galpão original. Um mezanino em aço leve abriga o quarto e libera o piso térreo para o ateliê, a cozinha e uma longa mesa de trabalho.",
      "As intervenções novas são claramente contemporâneas e reversíveis, permitindo que a história do edifício continue legível.",
    ],
    cover: { src: images.interiorLoft, alt: "Loft com pé direito alto e grandes janelas", orientation: "portrait" },
    gallery: [
      { src: images.interiorStudio, alt: "Ateliê com mesa de trabalho e luz natural", orientation: "landscape" },
      { src: images.interiorBedroom, alt: "Quarto sereno em tons neutros", orientation: "landscape" },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const getNextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
