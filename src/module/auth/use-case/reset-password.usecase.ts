import { logger } from "../../../config/logger";
import { forbidden, notFound } from "../../../errors/app-error";
import type { ResetPasswordDto } from "../dto/auth.dto";
import { AUTH_EVENTS } from "../events/auth.events";
import { authRepository } from "../repository/auth.repository";
import { passwordService } from "../service/password.service";

export const resetPasswordUseCase = async (
  params: {
    actorRole: "MASTER" | "ADMIN" | "USER";
    actorCompanyId: string;
    targetUserId: string;
  } & ResetPasswordDto,
) => {
  const { actorRole, actorCompanyId, targetUserId, newPassword } = params;

  if (actorRole !== "MASTER" && actorRole !== "ADMIN") {
    throw forbidden("Only ADMIN or MASTER can reset passwords", "RESET_NOT_ALLOWED");
  }

  const targetUser =
    actorRole === "MASTER"
      ? await authRepository.findUserById(targetUserId)
      : await authRepository.findUserByIdWithinCompany(targetUserId, actorCompanyId);

  if (!targetUser) {
    throw notFound("Target user not found", "TARGET_USER_NOT_FOUND");
  }

  const passwordHash = await passwordService.hash(newPassword);
  await authRepository.updateUserPassword(targetUser.id, passwordHash, true);
  await authRepository.deleteSessionByUserId(targetUser.id);

  logger.info({
    action: AUTH_EVENTS.PASSWORD_RESET,
    actorRole,
    targetUserId: targetUser.id,
  });
};
