import type { NextFunction, Request, Response } from "express";

import { forbidden } from "../../../errors/app-error";

export const passwordStateMiddleware = (
  request: Request,
  _response: Response,
  next: NextFunction,
) => {
  if (request.auth?.mustChangePassword) {
    next(
      forbidden(
        "Password change required before accessing protected resources",
        "PASSWORD_CHANGE_REQUIRED",
      ),
    );
    return;
  }

  next();
};
