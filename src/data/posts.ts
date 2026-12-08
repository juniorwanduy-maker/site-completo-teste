import type { Post } from "@/lib/types";
import { images } from "./images";

export const posts: Post[] = [
  {
    slug: "o-silencio-como-material",
    title: "O silêncio como material de projeto",
    date: "2026-11-18",
    category: "Ensaio",
    readingTime: "6 min",
    author: "Helena Moraes",
    excerpt:
      "Projetar o que não está lá: sobre vazios, pausas e a arte de retirar até que só reste o essencial.",
    cover: { src: images.interiorWhite, alt: "Interior minimalista com parede branca e luz suave", orientation: "landscape" },
    body: [
      { type: "p", text: "Existe uma qualidade nos bons espaços que raramente aparece nas fotografias. É algo que se percebe com o corpo: a forma como o som se comporta, a temperatura da luz, a distância confortável entre as coisas. Chamamos isso, no estúdio, de silêncio." },
      { type: "p", text: "O silêncio não é ausência. É uma presença construída com cuidado, que exige tanto trabalho quanto qualquer elemento visível. Cada parede que decidimos não construir, cada material que escolhemos não usar, é uma decisão de projeto." },
      { type: "h2", text: "Retirar até restar o essencial" },
      { type: "p", text: "Nossos projetos costumam começar cheios. As primeiras plantas acumulam desejos, referências e soluções. O trabalho real começa quando passamos a retirar, perguntando a cada elemento se ele é de fato necessário." },
      { type: "quote", text: "A arquitetura mais difícil é aquela que parece não ter sido desenhada." },
      { type: "p", text: "Esse processo de subtração não é estético apenas. Espaços mais simples são mais fáceis de manter, envelhecem melhor e deixam lugar para a vida de quem os habita. Uma casa não deve competir com seus moradores." },
      { type: "image", image: { src: images.interiorBright, alt: "Ambiente claro com poucos objetos e luz lateral", orientation: "landscape" }, caption: "Apartamento Jardins, 2025." },
      { type: "h2", text: "A luz como protagonista" },
      { type: "p", text: "Quando um espaço é silencioso, a luz ganha voz. Ela passa a desenhar os ambientes ao longo do dia, revelando texturas e criando atmosferas que nenhum objeto decorativo seria capaz de produzir." },
      { type: "p", text: "Talvez seja essa a nossa maior ambição: projetar lugares que respirem, onde o tempo possa ser percebido e onde a arquitetura permaneça, discreta, muito depois de a novidade ter passado." },
    ],
  },
  {
    slug: "materiais-que-envelhecem-bem",
    title: "Materiais que envelhecem bem",
    date: "2026-10-02",
    category: "Materiais",
    readingTime: "5 min",
    author: "Rafael Duarte",
    excerpt:
      "Concreto, madeira, pedra e cal: por que preferimos materiais que ganham beleza com o uso e o tempo.",
    cover: { src: images.interiorConcrete, alt: "Parede de concreto aparente com textura de fôrma de madeira", orientation: "landscape" },
    body: [
      { type: "p", text: "Uma das perguntas que mais fazemos aos clientes é: como você imagina esta casa daqui a vinte anos? A resposta orienta boa parte das escolhas de materiais." },
      { type: "p", text: "Materiais naturais e honestos registram a passagem do tempo de maneira digna. A madeira escurece, a pedra ganha pátina, o concreto suaviza. Em vez de parecerem gastos, parecem vividos." },
      { type: "h2", text: "Honestidade construtiva" },
      { type: "p", text: "Preferimos mostrar como as coisas são feitas. Uma laje de concreto aparente conta como foi construída; uma viga de madeira revela o trabalho da estrutura. Revestimentos que imitam outros materiais costumam envelhecer mal, porque a imitação se denuncia com o desgaste." },
      { type: "quote", text: "Um bom material não precisa de manutenção constante para continuar bonito." },
      { type: "p", text: "Há também uma dimensão ambiental. Materiais duráveis e locais reduzem trocas, transporte e desperdício. A sustentabilidade, para nós, começa por construir coisas que não precisem ser substituídas." },
    ],
  },
  {
    slug: "visita-casa-do-vale",
    title: "Bastidores: a obra da Casa do Vale",
    date: "2026-08-21",
    category: "Bastidores",
    readingTime: "4 min",
    author: "Equipe ARCH STUDIO",
    excerpt:
      "Do primeiro croqui à entrega das chaves: um relato sobre os dois anos de obra de um dos nossos projetos mais queridos.",
    cover: { src: images.houseGarden, alt: "Casa contemporânea concluída cercada por jardim", orientation: "landscape" },
    body: [
      { type: "p", text: "A Casa do Vale levou dois anos para sair do papel. Neste texto, reunimos algumas lições aprendidas ao longo da obra, das fundações em terreno inclinado à concretagem do grande vão da sala." },
      { type: "h2", text: "Ouvir o terreno" },
      { type: "p", text: "Passamos semanas visitando o lote em diferentes horários antes de traçar qualquer linha. Foi assim que entendemos de onde vinha o vento, onde a luz da tarde incomodava e qual era a vista que a família mais queria preservar." },
      { type: "p", text: "Essas observações definiram a implantação em três volumes e a posição do beiral, que hoje é o elemento mais marcante da casa." },
      { type: "quote", text: "O terreno já tinha a casa desenhada. Só precisávamos escutar." },
      { type: "p", text: "A obra teve seus desafios, mas a parceria com a construtora e a confiança da família permitiram manter a integridade do projeto do início ao fim." },
    ],
  },
  {
    slug: "pequenos-espacos-grandes-ideias",
    title: "Pequenos espaços, decisões precisas",
    date: "2026-06-10",
    category: "Interiores",
    readingTime: "5 min",
    author: "Marina Costa",
    excerpt:
      "Como a marcenaria sob medida e uma paleta restrita podem fazer um apartamento compacto parecer generoso.",
    cover: { src: images.interiorShelf, alt: "Estante de madeira sob medida em apartamento compacto", orientation: "landscape" },
    body: [
      { type: "p", text: "Em espaços pequenos, cada centímetro conta, e cada decisão fica mais visível. Por isso, projetos compactos exigem uma precisão que às vezes os grandes espaços permitem dispensar." },
      { type: "h2", text: "Marcenaria como arquitetura" },
      { type: "p", text: "Tratamos a marcenaria como parte da arquitetura, não como mobiliário adicionado depois. Armários que vão do piso ao teto, nichos integrados às paredes e portas sem puxadores aparentes ajudam a criar superfícies contínuas e calmas." },
      { type: "quote", text: "Menos materiais, mais intenção." },
      { type: "p", text: "Uma paleta reduzida, com dois ou três materiais no máximo, evita a fragmentação visual e faz o espaço parecer maior do que realmente é." },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
