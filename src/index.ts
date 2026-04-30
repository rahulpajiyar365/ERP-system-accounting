import { env, isProduction } from "./config/env";
import express, { NextFunction, Request, Response } from "express";
import helmet from "helmet";
import rateLimit, { ipKeyGenerator } from "express-rate-limit";
import cookieParser from "cookie-parser";
import cors from "cors";

import { prisma } from "./config/prisma";

import { logger } from "./config/logger";
import { errorHandler } from "./middleware/error-handler";
import { notFoundMiddleware } from "./middleware/not-found.middleware";
import { requestLoggerMiddleware } from "./middleware/request-logger.middleware";
import { authMiddleware } from "./module/auth/middleware/auth.middleware";
import { financialYearMiddleware } from "./module/auth/middleware/financial-year.middleware";
import { passwordStateMiddleware } from "./module/auth/middleware/password-state.middleware";
import { authRouter } from "./module/auth/routes/auth.routes";
import { protectedRouter } from "./module/auth/routes/protected.routes";
import crypto from "crypto";
import { accountRouter } from "./module/finance/routes/account.routes";
import { subAccountRouter } from "./module/finance/routes/subAccount.routes";
import { accountOneRouter } from "./module/finance/routes/accountGroupOne.routes";
import { accountTwoRouter } from "./module/finance/routes/accountGroupTwo.routes";

const app = express();

app.set("trust proxy", 1);

app.use((req: Request, res: Response, next: NextFunction) => {
  res.locals.cspNonce = crypto.randomBytes(16).toString("base64");
  next();
});

app.use(
  helmet({
    contentSecurityPolicy: {
      useDefaults: false,
      directives: {
        defaultSrc: ["'self'"],
        baseUri: ["'self'"],
        objectSrc: ["'none'"],
        frameAncestors: ["'self'"],

        scriptSrc: ["'self'", (req, res) => `'nonce-${res.locals.cspNonce}'`],
        scriptSrcAttr: ["'none'"],

        // LOW-04/06: Tightened — removed broad "https:" sources
        styleSrc: ["'self'"],
        imgSrc: ["'self'", "data:"],
        fontSrc: ["'self'"],

        connectSrc: ["'self'"],

        formAction: ["'self'"],
        upgradeInsecureRequests: [],
      },
    },
    // LOW-05: Explicit referrer policy
    referrerPolicy: { policy: "strict-origin-when-cross-origin" },
  }),
);

app.use(
  cors({
    origin: isProduction ? env.corsOrigins : "*",
    credentials: true,
  }),
);

app.use(express.json({ limit: "10kb" }));
app.use(cookieParser());
app.use(requestLoggerMiddleware);

app.get("/health", (_request, response) => {
  response.status(200).json({
    status: "ok",
  });
});

const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 50,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req: Request) => {
    const ip = ipKeyGenerator(req.ip!);
    const username = req.body?.username || "anon";

    return `${username}:${ip}`;
  },
});

// MED-07: Per-user rate limiter for protected routes
const protectedRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req: Request) => {
    const ip = ipKeyGenerator(req.ip!);
    const userId = req.auth?.userId;
    return userId ? `${userId}:${ip}` : ip;
  },
});

app.use("/api/auth", authRateLimiter, authRouter);
app.use("/api/account", accountRouter);
app.use("/api/sub-account", subAccountRouter);
app.use("/api/account-one", accountOneRouter);
app.use("/api/account-two", accountTwoRouter);

app.use(
  "/api",
  authMiddleware,
  passwordStateMiddleware,
  financialYearMiddleware,
  protectedRateLimiter,
  protectedRouter,
);
app.use(notFoundMiddleware);
app.use(errorHandler);

const start = async () => {
  await prisma.$connect();

  const server = app.listen(env.port, () => {
    logger.info({ port: env.port }, "Backend listening");
  });

  // LOW-07: Graceful shutdown
  const shutdown = async (signal: string) => {
    logger.info({ signal }, "Shutting down gracefully");
    server.close(async () => {
      await prisma.$disconnect();
      process.exit(0);
    });
  };

  process.on("SIGTERM", () => void shutdown("SIGTERM"));
  process.on("SIGINT", () => void shutdown("SIGINT"));
};

void start();
