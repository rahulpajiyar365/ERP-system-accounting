import "dotenv/config";

import argon2 from "argon2";
import {PrismaClient , Role} from "../prisma/generated/client.ts"
import { PrismaPg } from "@prisma/adapter-pg";

const connectionString = process.env.DATABASE_URL!;

const adapter = new PrismaPg({
  connectionString,
});

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  const companyName = process.env.SEED_COMPANY_NAME || "Himalaya Neo Tech";
  const username = process.env.SEED_MASTER_USERNAME || "master";
  const password = process.env.SEED_MASTER_PASSWORD || "ChangeMe123!";

  const company = await prisma.company.upsert({
    where: { name: companyName },
    update: {},
    create: { name: companyName },
  });

  const currentYear = new Date().getUTCFullYear();

  // Nepal FY (Shrawan 1 → Ashad end)
  const startDate = new Date(Date.UTC(currentYear, 6, 15));
  const endDate = new Date(Date.UTC(currentYear + 1, 6, 14, 23, 59, 59));

  await prisma.financialYear.upsert({
    where: {
      id: `${company.id}-default`,
    },
    update: {
      companyId: company.id,
      startDate,
      endDate,
      isActive: true,
    },
    create: {
      id: `${company.id}-default`,
      companyId: company.id,
      startDate,
      endDate,
      isActive: true,
    },
  });

  const passwordHash = await argon2.hash(password);

  await prisma.user.upsert({
    where: { username },
    update: {
      passwordHash,
      role: Role.MASTER,
      companyId: company.id,
      isActive: true,
      mustChangePassword: true,
    },
    create: {
      username,
      passwordHash,
      role: Role.MASTER,
      companyId: company.id,
      isActive: true,
      mustChangePassword: true,
    },
  });

  console.log(
    `Seeded master user '${username}' for company '${company.name}'.`
  );
  console.log("Change the seeded password immediately after first login.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });