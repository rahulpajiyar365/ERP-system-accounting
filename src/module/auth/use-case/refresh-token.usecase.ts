import { badRequest, unauthorized } from "../../../errors/app-error";
import { authRepository } from "../repository/auth.repository";
import { sessionService } from "../service/session.service";
import { tokenService } from "../service/token.service";

export const refreshTokenUseCase = async (refreshToken: string | undefined) => {
  if (!refreshToken) {
    throw badRequest("Refresh token is required", "MISSING_REFRESH_TOKEN");
  }

  // HIGH-04: Hash the incoming token before DB lookup
  const refreshTokenHash = tokenService.hashRefreshToken(refreshToken);
  const session = await authRepository.findSessionByRefreshToken(refreshTokenHash);

  if (!session) {
    throw unauthorized("Invalid refresh token", "INVALID_REFRESH_TOKEN");
  }

  await sessionService.ensureActiveSession(session, { userId: session.userId });

  const now = new Date();
  const nextRefreshToken = tokenService.generateRefreshToken();

  // HIGH-04: Store hash of new refresh token
  await authRepository.rotateRefreshToken(
    session.id,
    tokenService.hashRefreshToken(nextRefreshToken),
    now,
    sessionService.getExpiry(now),
  );

  const financialYear = await authRepository.getDefaultFinancialYear(session.user.companyId);

  return {
    // MED-01: Minimized JWT payload
    accessToken: tokenService.generateAccessToken({
      userId: session.user.id,
      sessionId: session.id,
    }),
    refreshToken: nextRefreshToken, // plaintext — goes to cookie only
    financialYear,
  };
};
