import type { Request } from "express";

import { env } from "../../../config/env";
import { logger } from "../../../config/logger";
import { forbidden, unauthorized } from "../../../errors/app-error";
import { AUTH_EVENTS } from "../events/auth.events";
import { authRepository, type SessionWithUser } from "../repository/auth.repository";
import { addMilliseconds, isExpired } from "../utils/time";

const getSessionExpiry = (now: Date): Date => addMilliseconds(now, env.sessionTimeoutMs);

const isSessionInactive = (session: SessionWithUser, now: Date): boolean =>
  now.getTime() - session.lastActivityAt.getTime() > env.sessionTimeoutMs ||
  isExpired(session.expiresAt);

export const sessionService = {
  getExpiry(now: Date) {
    return getSessionExpiry(now);
  },

  async ensureActiveSession(session: SessionWithUser | null, reasonContext?: { userId: string }) {
    if (!session) {
      throw unauthorized("Session not found", "SESSION_NOT_FOUND");
    }

    if (!session.user.isActive || !session.user.company.isActive) {
      await authRepository.deleteSessionByUserId(session.userId);
      throw forbidden("User or company is inactive", "USER_INACTIVE");
    }

    const now = new Date();

    if (isSessionInactive(session, now)) {
      await authRepository.deleteSessionByUserId(session.userId);
      logger.info({
        action: AUTH_EVENTS.SESSION_EXPIRED,
        userId: reasonContext?.userId ?? session.userId,
        sessionId: session.id,
      });
      throw unauthorized("Session expired", "SESSION_EXPIRED");
    }

    await authRepository.updateSessionActivity(session.id, now, getSessionExpiry(now));

    return {
      session,
      now,
    };
  },

  buildSessionMetadata(request: Request) {
    return {
      ipAddress: request.ip,
      userAgent: request.get("user-agent") ?? undefined,
    };
  },
};
