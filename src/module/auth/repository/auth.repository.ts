import type { Prisma, Role, Session, User } from "../../../../prisma/generated/client";

import { prisma } from "../../../config/prisma";

const sessionInclude = {
  user: {
    include: {
      company: true,
    },
  },
} satisfies Prisma.SessionInclude;

export type SessionWithUser = Prisma.SessionGetPayload<{
  include: typeof sessionInclude;
}>;

export const authRepository = {
  findUserByUsername(username: string) {
    return prisma.user.findUnique({
      where: { username },
      include: {
        company: true,
      },
    });
  },

  findUserById(userId: string) {
    return prisma.user.findUnique({
      where: { id: userId },
      include: {
        company: true,
      },
    });
  },

  findUserByIdWithinCompany(userId: string, companyId: string) {
    return prisma.user.findFirst({
      where: {
        id: userId,
        companyId,
      },
      include: {
        company: true,
      },
    });
  },

  createUser(data: {
    username: string;
    passwordHash: string;
    role: Role;
    companyId: string;
    mustChangePassword: boolean;
  }) {
    return prisma.user.create({
      data,
      include: {
        company: true,
      },
    });
  },

  deleteSessionByUserId(userId: string) {
    return prisma.session.deleteMany({
      where: { userId },
    });
  },

  deleteSessionById(sessionId: string) {
    return prisma.session.deleteMany({
      where: { id: sessionId },
    });
  },

  deleteSessionByRefreshToken(refreshTokenHash: string) {
    return prisma.session.deleteMany({
      where: { refreshToken: refreshTokenHash },
    });
  },

  createSession(data: {
    userId: string;
    refreshToken: string;
    ipAddress?: string;
    userAgent?: string;
    lastActivityAt: Date;
    expiresAt: Date;
  }) {
    return prisma.session.create({
      data,
    });
  },

  findSessionByUserId(userId: string) {
    return prisma.session.findUnique({
      where: { userId },
      include: sessionInclude,
    });
  },

  findSessionById(sessionId: string) {
    return prisma.session.findUnique({
      where: { id: sessionId },
      include: sessionInclude,
    });
  },

  findSessionByRefreshToken(refreshTokenHash: string) {
    return prisma.session.findUnique({
      where: { refreshToken: refreshTokenHash },
      include: sessionInclude,
    });
  },

  updateSessionActivity(sessionId: string, lastActivityAt: Date, expiresAt: Date) {
    return prisma.session.update({
      where: { id: sessionId },
      data: {
        lastActivityAt,
        expiresAt,
      },
    });
  },

  rotateRefreshToken(
    sessionId: string,
    refreshTokenHash: string,
    lastActivityAt: Date,
    expiresAt: Date,
  ) {
    return prisma.session.update({
      where: { id: sessionId },
      data: {
        refreshToken: refreshTokenHash,
        lastActivityAt,
        expiresAt,
      },
    });
  },

  updateUserPassword(userId: string, passwordHash: string, mustChangePassword: boolean) {
    return prisma.user.update({
      where: { id: userId },
      data: {
        passwordHash,
        mustChangePassword,
      },
      include: {
        company: true,
      },
    });
  },

  incrementFailedLoginAttempts(userId: string) {
    return prisma.user.update({
      where: { id: userId },
      data: {
        failedLoginAttempts: { increment: 1 },
      },
    });
  },

  lockUser(userId: string, lockedUntil: Date) {
    return prisma.user.update({
      where: { id: userId },
      data: { lockedUntil },
    });
  },

  resetFailedLoginAttempts(userId: string) {
    return prisma.user.update({
      where: { id: userId },
      data: {
        failedLoginAttempts: 0,
        lockedUntil: null,
      },
    });
  },

  getFinancialYearById(companyId: string, financialYearId: string) {
    return prisma.financialYear.findFirst({
      where: {
        id: financialYearId,
        companyId,
        isActive: true,
      },
    });
  },

  getDefaultFinancialYear(companyId: string) {
    return prisma.financialYear.findFirst({
      where: {
        companyId,
        isActive: true,
      },
      orderBy: {
        startDate: "desc",
      },
    });
  },

  findCompany(companyId: string) {
    return prisma.company.findUnique({
      where: { id: companyId },
    });
  },
};

export type UserWithCompany = User & {
  company: {
    id: string;
    name: string;
    isActive: boolean;
    createdAt: Date;
  };
};

export type SessionRecord = Session;
