import { Role } from "../../../../prisma/generated/client";
import { Router } from "express";
import rateLimit from "express-rate-limit";

import { authController } from "../controller/auth.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { requireRole } from "../middleware/require-role.middleware";

export const authRouter = Router();

// MED-04: Dedicated stricter rate limiter for password change
const changePasswordLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
});

authRouter.post("/login", authController.login);
authRouter.post("/refresh", authMiddleware, authController.refresh);
authRouter.post("/logout", authMiddleware, authController.logout);
authRouter.get("/me", authMiddleware, authController.me);
authRouter.post(
  "/change-password",
  authMiddleware,
  changePasswordLimiter,
  authController.changePassword,
);
authRouter.post(
  "/users",
  authMiddleware,
  requireRole(Role.ADMIN, Role.MASTER),
  authController.createUser,
);
// authRouter.post(
//   "/selection",
//   authMiddleware,
//   requireRole(Role.ADMIN, Role.MASTER),
//   authController.createUser,
// );
authRouter.post(
  "/users/:userId/reset-password",
  authMiddleware,
  requireRole(Role.ADMIN, Role.MASTER),
  authController.resetPassword,
);
