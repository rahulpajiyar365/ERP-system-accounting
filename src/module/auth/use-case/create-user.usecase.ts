import type { Role } from "../../../../prisma/generated/client";

import { conflict, forbidden, notFound } from "../../../errors/app-error";
import type { CreateUserDto } from "../dto/auth.dto";
import { authRepository } from "../repository/auth.repository";
import { passwordService } from "../service/password.service";

export const createUserUseCase = async (
  params: {
    actorRole: Role;
    actorCompanyId: string;
  } & CreateUserDto,
) => {
  const {
    actorRole,
    actorCompanyId,
    username,
    password,
    role,
    companyId,
    mustChangePassword = true,
  } = params;

  if (actorRole !== "MASTER" && actorRole !== "ADMIN") {
    throw forbidden("Only ADMIN or MASTER can create users", "CREATE_USER_NOT_ALLOWED");
  }

  if (actorRole === "ADMIN" && role === "MASTER") {
    throw forbidden("ADMIN cannot create MASTER users", "ROLE_NOT_ALLOWED");
  }

  const existingUser = await authRepository.findUserByUsername(username);

  if (existingUser) {
    throw conflict("Username already exists", "USERNAME_EXISTS");
  }

  const resolvedCompanyId = actorRole === "MASTER" ? companyId ?? actorCompanyId : actorCompanyId;
  const company = await authRepository.findCompany(resolvedCompanyId);

  if (!company || !company.isActive) {
    throw notFound("Company not found", "COMPANY_NOT_FOUND");
  }

  const passwordHash = await passwordService.hash(password);

  return authRepository.createUser({
    username,
    passwordHash,
    role,
    companyId: resolvedCompanyId,
    mustChangePassword,
  });
};
