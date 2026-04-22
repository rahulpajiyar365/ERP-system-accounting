import type { NextFunction, Request, Response } from "express";

import { badRequest, forbidden, notFound } from "../../../errors/app-error";
import { authRepository } from "../repository/auth.repository";

export const financialYearMiddleware = async (
  request: Request,
  _response: Response,
  next: NextFunction,
) => {
  try {
    if (!request.auth) {
      throw forbidden("Auth context missing", "AUTH_CONTEXT_MISSING");
    }

    const requestedFinancialYearId = request.get("x-financial-year-id") ?? undefined;

    const financialYear = requestedFinancialYearId
      ? await authRepository.getFinancialYearById(
          request.auth.companyId,
          requestedFinancialYearId,
        )
      : await authRepository.getDefaultFinancialYear(request.auth.companyId);

    if (!financialYear) {
      throw requestedFinancialYearId
        ? notFound("Financial year not found", "FINANCIAL_YEAR_NOT_FOUND")
        : badRequest("No active financial year configured", "NO_ACTIVE_FINANCIAL_YEAR");
    }

    request.scope = {
      financialYearId: financialYear.id,
    };

    next();
  } catch (error) {
    next(error);
  }
};
