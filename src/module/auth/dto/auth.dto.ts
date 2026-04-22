import type { Role } from "../../../../prisma/generated/client";
import type { Request } from "express";

export type LoginDto = {
  username: string;
  password: string;
  financialYearId?: string;
};

export type LoginUseCaseDto = LoginDto & {
  request: Request;
};

export type RefreshTokenDto = {
  refreshToken?: string;
};

export type LogoutDto = {
  refreshToken?: string;
};

export type ChangePasswordDto = {
  currentPassword: string;
  newPassword: string;
};

export type CreateUserDto = {
  username: string;
  password: string;
  role: Role;
  companyId?: string;
  mustChangePassword?: boolean;
};

export type ResetPasswordDto = {
  newPassword: string;
};

export type ResetPasswordParamsDto = {
  userId: string;
};

export type AuthUserDto = {
  id: string;
  username: string;
  role: Role;
  companyId: string;
  mustChangePassword: boolean;
};

export type FinancialYearDto = {
  id: string;
  startDate: Date;
  endDate: Date;
  isActive: boolean;
};

export type AuthTokensDto = {
  accessToken: string;
  refreshToken: string;
};

export type LoginResponseDto = AuthTokensDto & {
  user: AuthUserDto;
  financialYear: FinancialYearDto;
};

export type RefreshTokenResponseDto = AuthTokensDto & {
  financialYear: FinancialYearDto | null;
};

export type ChangePasswordResponseDto = AuthTokensDto & {
  mustChangePassword: boolean;
};
