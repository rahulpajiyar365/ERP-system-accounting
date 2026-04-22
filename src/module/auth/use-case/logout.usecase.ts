import { badRequest } from "../../../errors/app-error";
import type { LogoutDto } from "../dto/auth.dto";
import { authRepository } from "../repository/auth.repository";
import { tokenService } from "../service/token.service";

export const logoutUseCase = async (
  params: {
    sessionId?: string;
  } & LogoutDto,
) => {
  const { sessionId, refreshToken } = params;

  if (sessionId) {
    await authRepository.deleteSessionById(sessionId);
    return;
  }

  if (refreshToken) {
    // HIGH-04: Hash the refresh token before DB lookup
    const refreshTokenHash = tokenService.hashRefreshToken(refreshToken);
    await authRepository.deleteSessionByRefreshToken(refreshTokenHash);
    return;
  }

  throw badRequest("A session identifier or refresh token is required", "MISSING_LOGOUT_TARGET");
};
