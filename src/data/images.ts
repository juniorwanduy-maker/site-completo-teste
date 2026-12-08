/**
 * Todas as imagens do site ficam centralizadas aqui.
 * Para trocar uma imagem, substitua o ID do Unsplash (ou a URL inteira)
 * pelo endereço da sua própria fotografia.
 */
const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const images = {
  // Hero
  hero: unsplash("1487958449943-2429e8be8625", 2400),

  // Arquitetura e fachadas
  concreteCurve: unsplash("1511818966892-d7d671e672a2"),
  bwFacade: unsplash("1486718448742-163732cd1544"),
  whiteHouse: unsplash("1494526585095-c41746248156"),
  modernHouse: unsplash("1600585154340-be6161a56a0c"),
  modernHouseNight: unsplash("1600585154526-990dced4db0d"),
  houseGarden: unsplash("1600596542815-ffad4c1539a9"),
  housePool: unsplash("1512917774080-9991f1c4c750"),
  houseLuxury: unsplash("1613490493576-7fde63acd811"),
  houseDusk: unsplash("1600047509807-ba8f99d2cdde"),
  houseWood: unsplash("1574362848149-11496d93a7c7"),
  houseClassic: unsplash("1480074568708-e7b720bb3f09"),
  houseHill: unsplash("1464146072230-91cabc968266"),
  houseFront: unsplash("1558036117-15d82a90b9b1"),
  houseFacade: unsplash("1416331108676-a22ccb276e35"),
  towerAbstract: unsplash("1518005020951-eccb494ad742"),
  buildingLines: unsplash("1505843513577-22bb7d21e455"),
  cityBuilding: unsplash("1449157291145-7efd050a4d0e"),
  buildingSky: unsplash("1545324418-cc1a3fa10c00"),
  archDetail: unsplash("1479839672679-a46483c0e7c8"),
  facadeGrid: unsplash("1431576901776-e539bd916ba2"),
  facadeWindows: unsplash("1460574283810-2aab119d8511"),
  glassTower: unsplash("1496307653780-42ee777d4833"),
  concreteStairs: unsplash("1534237710431-e2fc698436d0"),
  gallerySpace: unsplash("1508450859948-4e04fabaa4ea"),
  stairs: unsplash("1470723710355-95304d8aece4"),
  skyline: unsplash("1477959858617-67f85cf4f1df"),
  drawings: unsplash("1503387762-592deb58ef4e"),

  // Interiores
  interiorLiving: unsplash("1600607687939-ce8a6c25118c"),
  interiorKitchen: unsplash("1600566753190-17f0baa2a6c3"),
  interiorBright: unsplash("1600210492486-724fe5c67fb0"),
  interiorWarm: unsplash("1616486338812-3dadae4b4ace"),
  interiorSofa: unsplash("1618221195710-dd6b41faaea6"),
  interiorChair: unsplash("1524758631624-e2822e304c36"),
  interiorTable: unsplash("1513694203232-719a280e022f"),
  interiorLoft: unsplash("1493809842364-78817add7ffb"),
  interiorPlants: unsplash("1502005229762-cf1b2da7c5d6"),
  interiorMinimal: unsplash("1517581177682-a085bb7ffb15"),
  interiorCabinet: unsplash("1556912173-3bb406ef7e77"),
  interiorLounge: unsplash("1586023492125-27b2c045efd7"),
  interiorDining: unsplash("1600573472550-8090b5e0745e"),
  interiorBath: unsplash("1600566752355-35792bedcfea"),
  interiorShelf: unsplash("1507089947368-19c1da9775ae"),
  interiorWhite: unsplash("1567767292278-a4f21aa2d36e"),
  interiorBedroom: unsplash("1505691938895-1758d7feb511"),
  interiorConcrete: unsplash("1554995207-c18c203602cb"),
  interiorStudio: unsplash("1519710164239-da123dc03ef4"),

  // Escritórios
  officeOpen: unsplash("1497366216548-37526070297c"),
  officeMeeting: unsplash("1497366811353-6870744d04b2"),
  officeLight: unsplash("1537726235470-8504e3beef77"),
  officeDesk: unsplash("1531973576160-7125cd663d86"),

  // Equipe (exibidas em preto e branco)
  team1: unsplash("1507003211169-0a1dd7228f2d", 800),
  team2: unsplash("1494790108377-be9c29b29330", 800),
  team3: unsplash("1500648767791-00dcc994a43e", 800),
  team4: unsplash("1438761681033-6461ffad8d80", 800),
  team5: unsplash("1472099645785-5658abf4ff4e", 800),
  team6: unsplash("1544005313-94ddf0286df2", 800),
} as const;
