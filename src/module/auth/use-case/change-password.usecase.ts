import { logger } from "../../../config/logger";
import { badRequest, unauthorized } from "../../../errors/app-error";
import { authRepository } from "../repository/auth.repository";
import { passwordService } from "../service/password.service";
import { tokenService } from "../service/token.service";
import { sessionService } from "../service/session.service";

export const changePasswordUseCase = async (params: {
  userId: string;
  currentPassword: string;
  newPassword: string;
  sessionId: string;
}) => {
  const { userId, currentPassword, newPassword, sessionId } = params;
  const user = await authRepository.findUserById(userId);

  if (!user) {
    throw unauthorized("User not found", "USER_NOT_FOUND");
  }

  const passwordMatches = await passwordService.verify(currentPassword, user.passwordHash);

  if (!passwordMatches) {
    throw unauthorized("Current password is incorrect", "INVALID_CURRENT_PASSWORD");
  }

  // HIGH-03: Prevent reusing the same password
  if (currentPassword === newPassword) {
    throw badRequest("New password must differ from current password", "SAME_PASSWORD");
  }

  const passwordHash = await passwordService.hash(newPassword);
  const updatedUser = await authRepository.updateUserPassword(userId, passwordHash, false);
  const now = new Date();
  const refreshToken = tokenService.generateRefreshToken();

  // HIGH-04: Store hash of refresh token
  await authRepository.rotateRefreshToken(
    sessionId,
    tokenService.hashRefreshToken(refreshToken),
    now,
    sessionService.getExpiry(now),
  );

  logger.info({
    action: "PASSWORD_CHANGED",
    userId,
  });

  return {
    // MED-01: Minimized JWT payload
    accessToken: tokenService.generateAccessToken({
      userId: updatedUser.id,
      sessionId,
    }),
    refreshToken, // plaintext — goes to cookie only
    mustChangePassword: updatedUser.mustChangePassword,
  };
};
