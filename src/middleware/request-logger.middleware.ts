import type { NextFunction, Request, Response } from "express";
import crypto from "crypto";

import { logger } from "../config/logger";

export const requestLoggerMiddleware = (
  request: Request,
  response: Response,
  next: NextFunction,
) => {
  // LOW-03: Unique request ID for tracing and log correlation
  const requestId = crypto.randomUUID();
  request.requestId = requestId;
  response.setHeader("X-Request-Id", requestId);

  const startedAt = Date.now();

  response.on("finish", () => {
    logger.info({
      requestId,
      method: request.method,
      path: request.originalUrl,
      statusCode: response.statusCode,
      durationMs: Date.now() - startedAt,
      userId: request.auth?.userId,
    });
  });

  next();
};
