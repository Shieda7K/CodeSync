import { PrismaClient } from '../src/generated/prisma/index.js';
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando Seed...');

  // 1. Cria o Usuário Admin para o Login (MANTENHA ISSO VITAL PARA O APP)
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

  console.log('✅ Seed finalizado com sucesso! Apenas conta Admin criada.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });