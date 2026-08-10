import { PrismaClient } from '@prisma/client';

async function main() {
  const prisma = new PrismaClient();
  try {
    const result = await prisma.$queryRaw`SELECT 1 as ok`;
    console.log('DB OK:', JSON.stringify(result));
    await prisma.$disconnect();
    process.exit(0);
  } catch (e: any) {
    console.error('DB FAIL:', e.message);
    await prisma.$disconnect();
    process.exit(1);
  }
}
main();