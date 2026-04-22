import type { Request } from "express";

import { env } from "../../../config/env";
import { logger } from "../../../config/logger";
import { badRequest, forbidden, unauthorized } from "../../../errors/app-error";
import type { LoginDto } from "../dto/auth.dto";
import { AUTH_EVENTS } from "../events/auth.events";
import { authRepository } from "../repository/auth.repository";
import { passwordService } from "../service/password.service";
import { sessionService } from "../service/session.service";
import { tokenService } from "../service/token.service";
import { getClientIp } from "../utils/request";

export const loginUseCase = async (
  params: {
    request: Request;
  } & LoginDto,
) => {
  const { username, password, financialYearId, request } = params;
  const user = await authRepository.findUserByUsername(username);

  if (!user) {
    logger.warn({
      action: AUTH_EVENTS.LOGIN_FAILED,
      username,
      ip: getClientIp(request),
    });
    throw unauthorized("Invalid username or password", "INVALID_CREDENTIALS");
  }

  // HIGH-06: Account lockout check
  if (user.lockedUntil && user.lockedUntil.getTime() > Date.now()) {
    logger.warn({
      action: AUTH_EVENTS.LOGIN_FAILED,
      userId: user.id,
      reason: "account_locked",
      ip: getClientIp(request),
    });
    throw forbidden("Account temporarily locked. Try again later.", "ACCOUNT_LOCKED");
  }

  const passwordMatches = await passwordService.verify(password, user.passwordHash);

  if (!passwordMatches) {
    // HIGH-06: Increment failed attempts and lock if threshold exceeded
    const updated = await authRepository.incrementFailedLoginAttempts(user.id);
    if (updated.failedLoginAttempts >= env.maxFailedLoginAttempts) {
      await authRepository.lockUser(
        user.id,
        new Date(Date.now() + env.accountLockDurationMs),
      );
      logger.warn({
        action: AUTH_EVENTS.LOGIN_FAILED,
        userId: user.id,
        reason: "account_locked_threshold",
        ip: getClientIp(request),
      });
    }

    logger.warn({
      action: AUTH_EVENTS.LOGIN_FAILED,
      userId: user.id,
      ip: getClientIp(request),
    });
    throw unauthorized("Invalid username or password", "INVALID_CREDENTIALS");
  }

  if (!user.isActive || !user.company.isActive) {
    throw forbidden("User or company is inactive", "USER_INACTIVE");
  }

  // HIGH-06: Reset failed attempts on successful login
  if (user.failedLoginAttempts > 0 || user.lockedUntil) {
    await authRepository.resetFailedLoginAttempts(user.id);
  }

  const activeFinancialYear = financialYearId
    ? await authRepository.getFinancialYearById(user.companyId, financialYearId)
    : await authRepository.getDefaultFinancialYear(user.companyId);

  if (!activeFinancialYear) {
    throw badRequest("No active financial year available", "NO_ACTIVE_FINANCIAL_YEAR");
  }

  const previousSession = await authRepository.findSessionByUserId(user.id);

  if (previousSession) {
    await authRepository.deleteSessionByUserId(user.id);
    logger.info({
      action: AUTH_EVENTS.FORCED_LOGOUT,
      userId: user.id,
      reason: "new_login",
      oldSessionId: previousSession.id,
      ip: getClientIp(request),
    });
  }

  const now = new Date();
  const refreshToken = tokenService.generateRefreshToken();

  // HIGH-04: Store hash of refresh token in DB
  const session = await authRepository.createSession({
    userId: user.id,
    refreshToken: tokenService.hashRefreshToken(refreshToken),
    ipAddress: getClientIp(request),
    userAgent: request.get("user-agent") ?? undefined,
    lastActivityAt: now,
    expiresAt: sessionService.getExpiry(now),
  });

  logger.info({
    action: AUTH_EVENTS.LOGIN_SUCCESS,
    userId: user.id,
    ip: getClientIp(request),
  });

  return {
    // MED-01: Minimized JWT payload
    accessToken: tokenService.generateAccessToken({
      userId: user.id,
      sessionId: session.id,
    }),
    refreshToken, // plaintext — goes to cookie only
    user: {
      id: user.id,
      username: user.username,
      role: user.role,
      companyId: user.companyId,
      mustChangePassword: user.mustChangePassword,
    },
    financialYear: {
      id: activeFinancialYear.id,
      startDate: activeFinancialYear.startDate,
      endDate: activeFinancialYear.endDate,
      isActive: activeFinancialYear.isActive,
    },
  };
};
