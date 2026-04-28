import "dotenv/config";

const parseOrigins = (value: string | undefined): string[] => {
  if (!value) {
    return ["http://localhost:3000"];
  }

  return value
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
};

const requireEnv = (name: string): string => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
};

export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  port: Number(process.env.PORT ?? 4000),
  databaseUrl: process.env.DATABASE_URL,
  jwtSecret: requireEnv("JWT_SECRET"),
  accessTokenTtl: process.env.ACCESS_TOKEN_TTL ?? "15m",
  refreshCookieName: process.env.REFRESH_COOKIE_NAME ?? "hnt_refresh_token",
  corsOrigins: parseOrigins(process.env.CORS_ORIGIN),
  sessionTimeoutMs: 60 * 60 * 1000,
  maxFailedLoginAttempts: 5,
  accountLockDurationMs: 15 * 60 * 1000, // 15 minutes
};

export const isProduction = env.nodeEnv === "production";
