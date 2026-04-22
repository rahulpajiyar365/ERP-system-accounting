import crypto from "node:crypto";

import { signAccessToken, type AccessTokenPayload } from "../../../config/jwt";

export const tokenService = {
  generateAccessToken(payload: AccessTokenPayload) {
    return signAccessToken(payload);
  },

  generateRefreshToken() {
    // allow signrefreshToken
    return crypto.randomBytes(48).toString("hex");
  },

  

  hashRefreshToken(token: string) {
    return crypto.createHash("sha256").update(token).digest("hex");
  },
};
