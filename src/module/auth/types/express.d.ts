import type { AuthContext, FinancialScope } from "../model/auth.model";

declare global {
  namespace Express {
    interface Request {
      auth?: AuthContext;
      scope?: FinancialScope;
      requestId?: string;
    }
  }
}

export {};
