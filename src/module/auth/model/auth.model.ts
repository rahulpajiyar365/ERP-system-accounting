import type { Role } from "../../../../prisma/generated/client";

export type AuthContext = {
  userId: string;
  sessionId: string;
  role: Role;
  companyId: string;
  mustChangePassword: boolean;
};

export type FinancialScope = {
  financialYearId: string;
};
