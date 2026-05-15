import { PrismaClient } from '../src/generated/prisma/index.js';
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando Seed...');

  // 1. Cria o Usuário Admin para o Login
  const user = await prisma.user.upsert({
    where: { email: 'admin@prodsync.com' },
    update: {},
    create: {
      email: 'admin@prodsync.com',
      password: '123', // Em produção usaríamos bcrypt
      name: 'Vitor Admin',
      company: 'Codesync Logística',
      erpType: 'PRODSYNC',
      themeColor: 'blue'
    },
  });

  // 2. Cria uma Nota Fiscal para testar o Scanner
  await prisma.notaFiscal.create({
    data: {
      numero: 'NF-1001',
      fornecedor: 'Distribuidora UNISO',
      transportadora: 'Correios Fast',
      userId: user.id,
      status: 'PENDENTE',
      itens: {
        create: [
          { ean: '7891234567890', nome: 'Teclado Mecânico', qtd_esperada: 5 },
          { ean: '7899876543210', nome: 'Mouse Gamer', qtd_esperada: 10 },
        ]
      }
    }
  });

  await prisma.notaFiscal.create({
    data: {
      id: 101, // Forçando o ID para bater com o seu teste
      numero: "001.002.333",
      fornecedor: "Aços & Metais Ltda",
      transportadora: "TransRapido",
      data_emissao: new Date(),
      status: "pendente",
      itens: {
        create: [
          {
            codigo: "9788573516975",
            descricao: "Manga One Piece",
            quantidade: 1,
            conferido: 0,
          },
        ],
      },
    },
  });

  await prisma.notaFiscal.create({
    data: {
      id: 102,
      numero: "001.999.888",
      fornecedor: "Eletrônicos S.A.",
      transportadora: "LogBrasil",
      data_emissao: new Date(),
      status: "pendente",
      itens: {
        create: [
          { codigo: "789300", descricao: "Fone QCY", quantidade: 20, conferido: 0 },
        ],
      },
    },
  });

  console.log('✅ Seed finalizado com sucesso!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });