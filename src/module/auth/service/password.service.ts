import argon2 from "argon2";

export const passwordService = {
  hash(password: string) {
    return argon2.hash(password);
  },

  verify(password: string, passwordHash: string) {
    return argon2.verify(passwordHash, password);
  },
};
