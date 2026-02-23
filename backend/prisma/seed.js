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