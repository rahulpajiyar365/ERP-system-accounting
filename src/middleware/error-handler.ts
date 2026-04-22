import type { NextFunction, Request, Response } from "express";

import { ZodError } from "zod";

import { logger } from "../config/logger";
import { isProduction } from "../config/env";
import { AppError } from "../errors/app-error";

export const errorHandler = (
  error: unknown,
  _request: Request,
  response: Response,
  _next: NextFunction,
) => {
  if (error instanceof AppError) {
    response.status(error.statusCode).json({
      error: error.message,
      code: error.code,
    });
    return;
  }

  if (error instanceof ZodError) {
    response.status(400).json({
      error: "Validation failed",
      code: "VALIDATION_ERROR",
      details: isProduction ? undefined : error.flatten(),
    });
    return;
  }

  logger.error({ err: error }, "Unhandled error");

  response.status(500).json({
    error: "Internal server error",
  });
};
