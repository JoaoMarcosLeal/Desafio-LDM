import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function seed() {
  await prisma.game.deleteMany({});
  const catEstrategia = await prisma.category.upsert({
    where: { name: 'Estratégia' },
    update: {},
    create: { name: 'Estratégia' },
  });

  const catFamilia = await prisma.category.upsert({
    where: { name: 'Família' },
    update: {},
    create: { name: 'Família' },
  });

  const catCooperativo = await prisma.category.upsert({
    where: { name: 'Cooperativo' },
    update: {},
    create: { name: 'Cooperativo' },
  });

  // Mecânicas
  const mecAlocacao = await prisma.mechanic.upsert({
    where: { name: 'Alocação de Trabalhadores' },
    update: {},
    create: { name: 'Alocação de Trabalhadores' },
  });

  const mecGestaoMao = await prisma.mechanic.upsert({
    where: { name: 'Gestão de Mão' },
    update: {},
    create: { name: 'Gestão de Mão' },
  });

  const mecRolagemDados = await prisma.mechanic.upsert({
    where: { name: 'Rolagem de Dados' },
    update: {},
    create: { name: 'Rolagem de Dados' },
  });

  const boardGames = [
    {
      title: 'Catan',
      description:
        'Jogadores tentam ser a força dominante na ilha de Catan construindo assentamentos.',
      releaseYear: 1995,
      minPlayers: 3,
      maxPlayers: 4,
      playingTime: 90,
      imageUrl:
        'https://cf.geekdo-images.com/W3Bs9D6sYUvOGBY9G_vL_w__itemrep/img/8939N9XnN9XnN9Xn/catan.jpg',
      categories: [catEstrategia.id, catFamilia.id],
      mechanics: [mecGestaoMao.id, mecRolagemDados.id],
    },
    {
      title: 'Pandemic',
      description:
        'Várias doenças virulentas surgiram simultaneamente em todo o mundo!',
      releaseYear: 2008,
      minPlayers: 2,
      maxPlayers: 4,
      playingTime: 45,
      imageUrl: 'https://cf.geekdo-images.com/S_p_X_j_X_V_p_p_j_X/pandemic.jpg',
      categories: [catCooperativo.id, catEstrategia.id],
      mechanics: [mecGestaoMao.id],
    },
    {
      title: 'Agricola',
      description:
        'Você é um fazendeiro em uma cabana de madeira com seu cônjuge e pouco mais.',
      releaseYear: 2007,
      minPlayers: 1,
      maxPlayers: 5,
      playingTime: 90,
      imageUrl:
        'https://cf.geekdo-images.com/rpY_p2on-le9SdB9G_vL_w__itemrep/img/S2S7629S0C0T-U5Y/agricola.jpg',
      categories: [catEstrategia.id],
      mechanics: [mecAlocacao.id],
    },
    {
      title: 'Azul',
      description:
        'Introduzido pelos mouros, os azulejos agora ganharam o coração dos portugueses.',
      releaseYear: 2017,
      minPlayers: 2,
      maxPlayers: 4,
      playingTime: 45,
      imageUrl:
        'https://cf.geekdo-images.com/tzm_p2on-le9SdB9G_vL_w__itemrep/img/S2S7629S0C0T-U5Y/azul.jpg',
      categories: [catFamilia.id],
      mechanics: [mecGestaoMao.id],
    },
  ];

  for (const game of boardGames) {
    const { categories, mechanics, ...gameData } = game;

    await prisma.game.create({
      data: {
        ...gameData,
        categories: {
          connect: categories.map((id) => ({ id })),
        },
        mechanics: {
          connect: mechanics.map((id) => ({ id })),
        },
      },
    });
  }
}

seed().then(() => {
  console.log('Database seeded!');
  prisma.$disconnect();
});
