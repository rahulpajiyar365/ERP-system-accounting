import type { NextFunction, Request, Response } from "express";

import type { Role } from "../../../../prisma/generated/client";

import { forbidden } from "../../../errors/app-error";
import { logger } from "../../../config/logger";

export const requireRole =
  (...allowedRoles: Role[]) =>
  (request: Request, _response: Response, next: NextFunction) => {
    if (!request.auth || !allowedRoles.includes(request.auth.role)) {
      next(forbidden("Insufficient permissions", "INSUFFICIENT_PERMISSIONS"));
      return;
    }
    logger.warn(`${request.auth.role}`)
    next();
  };
