const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  const hash = (pw) => bcrypt.hash(pw, 12);

  // ─── Users ──────────────────────────────────────────────────
  const seller = await prisma.user.upsert({
    where: { email: "seller@3dprintstudio.com" },
    update: {},
    create: {
      firstName: "Admin",
      lastName: "Seller",
      email: "seller@3dprintstudio.com",
      password: await hash("Seller123"),
      role: "SELLER",
    },
  });

  const designer = await prisma.user.upsert({
    where: { email: "designer@3dprintstudio.com" },
    update: {},
    create: {
      firstName: "Art",
      lastName: "Designer",
      email: "designer@3dprintstudio.com",
      password: await hash("Designer123"),
      role: "DESIGNER",
    },
  });

  const user = await prisma.user.upsert({
    where: { email: "user@test.com" },
    update: {},
    create: {
      firstName: "Test",
      lastName: "User",
      email: "user@test.com",
      password: await hash("User1234"),
      role: "USER",
    },
  });

  console.log("✅ Users created:");
  console.log("   📧 seller@3dprintstudio.com / Seller123");
  console.log("   📧 designer@3dprintstudio.com / Designer123");
  console.log("   📧 user@test.com / User1234");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
