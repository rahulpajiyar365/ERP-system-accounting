import type { Request, Response } from "express";

export const protectedController = {
  context(request: Request, response: Response) {
    response.status(200).json({
      user: request.auth,
      scope: request.scope,
    });
  },
};
