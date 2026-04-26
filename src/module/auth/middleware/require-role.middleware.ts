import type { NextFunction, Request, Response } from "express";

import type { Role } from "../../../../prisma/generated/client";

import { forbidden } from "../../../errors/app-error";

export const requireRole =
  (...allowedRoles: Role[]) =>
  (request: Request, _response: Response, next: NextFunction) => {
    if (!request.auth || !allowedRoles.includes(request.auth.role)) {
      next(forbidden("Insufficient permissions", "INSUFFICIENT_PERMISSIONS"));
      return;
    }
    console.warn("\n required Role\n");
    next();
  };
