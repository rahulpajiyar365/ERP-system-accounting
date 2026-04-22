import jwt from "jsonwebtoken";

import { env } from "./env";

export type AccessTokenPayload = {
  userId: string;
  sessionId: string;
};

// export type RefreshTokenPayload = {
//   refreshToken: string;
//   sessionId: string;
//   userId:String
// };
export const signAccessToken = (payload: AccessTokenPayload): string =>
  jwt.sign(payload, env.jwtSecret, {
    algorithm: "HS256",
    expiresIn: env.accessTokenTtl,
  });
// export const signRefreshToken = (payload: AccessTokenPayload): string =>
//   jwt.sign(payload, env.jwtSecret, {
//     algorithm: "HS256",
//     expiresIn: env.accessTokenTtl,
//   });
export const verifyAccessToken = (token: string): AccessTokenPayload =>
  jwt.verify(token, env.jwtSecret, { algorithms: ["HS256"] }) as AccessTokenPayload;
