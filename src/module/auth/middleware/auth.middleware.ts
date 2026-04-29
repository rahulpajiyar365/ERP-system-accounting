import type { NextFunction, Request, Response } from "express";

import { verifyAccessToken } from "../../../config/jwt";
import { logger } from "../../../config/logger";
import { unauthorized } from "../../../errors/app-error";
import { authRepository } from "../repository/auth.repository";
import { sessionService } from "../service/session.service";

export const authMiddleware = async (
  request: Request,
  _response: Response,
  next: NextFunction,
) => {
  try {
    const authorization = request.get("authorization");

    if (!authorization?.startsWith("Bearer ")) {
      throw unauthorized("Missing bearer token", "MISSING_TOKEN");
    }

    const token = authorization.slice("Bearer ".length);
    let payload;

    try {
      payload = verifyAccessToken(token);
    } catch (_error) {
      throw unauthorized("Invalid or expired access token", "INVALID_ACCESS_TOKEN");
    }

    // MED-02: Direct lookup by sessionId instead of userId
    const session = await authRepository.findSessionById(payload.sessionId);

    if (!session || session.userId !== payload.userId) {
      throw unauthorized("Session invalidated", "INVALID_SESSION");
    }

    await sessionService.ensureActiveSession(session, { userId: payload.userId });

    request.auth = {
      userId: session.user.id,
      sessionId: session.id,
      role: session.user.role,
      companyId: session.user.companyId,
      mustChangePassword: session.user.mustChangePassword,
    };
console.log(request.auth);
    next();
  } catch (error) {
    if (error instanceof Error) {
      logger.debug({ err: error.message }, "Auth middleware rejected request");
    }
    next(error);
  }
};
