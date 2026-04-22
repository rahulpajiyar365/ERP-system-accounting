import type { Request, Response } from "express";

import { env } from "../../../config/env";
import { verifyAccessToken } from "../../../config/jwt";
import type {
  ChangePasswordDto,
  CreateUserDto,
  LoginDto,
  ResetPasswordDto,
  ResetPasswordParamsDto,
} from "../dto/auth.dto";
import { changePasswordUseCase } from "../use-case/change-password.usecase";
import { createUserUseCase } from "../use-case/create-user.usecase";
import { loginUseCase } from "../use-case/login.usecase";
import { logoutUseCase } from "../use-case/logout.usecase";
import { refreshTokenUseCase } from "../use-case/refresh-token.usecase";
import { resetPasswordUseCase } from "../use-case/reset-password.usecase";
import {
  changePasswordSchema,
  createUserSchema,
  loginSchema,
  resetPasswordParamsSchema,
  resetPasswordSchema,
} from "../zod/auth.schema";

const refreshCookieOptions = {
  httpOnly: true,
  sameSite: "strict" as const,
  secure: env.nodeEnv !== "development",
  path: "/api/auth",
  maxAge: env.sessionTimeoutMs,
};

const setRefreshCookie = (response: Response, refreshToken: string) => {
  response.cookie(env.refreshCookieName, refreshToken, refreshCookieOptions);
};

const clearRefreshCookie = (response: Response) => {
  response.clearCookie(env.refreshCookieName, refreshCookieOptions);
};

const readRefreshCookie = (request: Request): string | undefined =>
  request.cookies?.[env.refreshCookieName];

export const authController = {
  async login(request: Request, response: Response) {
    const payload: LoginDto = loginSchema.parse(request.body);
    const result = await loginUseCase({
      ...payload,
      request,
    });

    const { refreshToken, ...body } = result;
    setRefreshCookie(response, refreshToken);

    response.status(200).json(body);
  },

  async refresh(request: Request, response: Response) {
    const refreshToken = readRefreshCookie(request);
    const result = await refreshTokenUseCase(refreshToken);

    const { refreshToken: newRefreshToken, ...body } = result;
    setRefreshCookie(response, newRefreshToken);

    response.status(200).json(body);
  },

  async logout(request: Request, response: Response) {
    const authorization = request.get("authorization");
    let sessionId: string | undefined;

    if (authorization?.startsWith("Bearer ")) {
      try {
        const tokenPayload = verifyAccessToken(
          authorization.slice("Bearer ".length),
        );
        sessionId = tokenPayload.sessionId;
      } catch (_error) {
        sessionId = undefined;
      }
    }

    await logoutUseCase({
      sessionId,
      refreshToken: readRefreshCookie(request),
    });

    clearRefreshCookie(response);

    response.status(204).send();
  },

  async me(request: Request, response: Response) {
    response.status(200).json({
      user: request.auth,
    });
  },

  async changePassword(request: Request, response: Response) {
    const payload: ChangePasswordDto = changePasswordSchema.parse(request.body);
    const result = await changePasswordUseCase({
      userId: request.auth!.userId,
      sessionId: request.auth!.sessionId,
      ...payload,
    });

    const { refreshToken, ...body } = result;
    setRefreshCookie(response, refreshToken);

    response.status(200).json(body);
  },

  async createUser(request: Request, response: Response) {
    const payload: CreateUserDto = createUserSchema.parse(request.body);
    const user = await createUserUseCase({
      actorRole: request.auth!.role,
      actorCompanyId: request.auth!.companyId,
      ...payload,
    });

    response.status(201).json({
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
        companyId: user.companyId,
        mustChangePassword: user.mustChangePassword,
      },
    });
  },
  

  async resetPassword(request: Request, response: Response) {
    const payload: ResetPasswordDto = resetPasswordSchema.parse(request.body);
    const params: ResetPasswordParamsDto = resetPasswordParamsSchema.parse(
      request.params,
    );

    await resetPasswordUseCase({
      actorRole: request.auth!.role,
      actorCompanyId: request.auth!.companyId,
      targetUserId: params.userId,
      newPassword: payload.newPassword,
    });

    response.status(204).send();
  },
};
