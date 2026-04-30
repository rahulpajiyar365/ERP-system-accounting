import type { Request, Response } from "express";

import { ZodError } from "zod";
import { Prisma } from "../../../../prisma/generated/client";
import { logger } from "../../../config/logger";
import { codeGenerator } from "../use-case/codeGenerator.usecase";
import { updateAccountGroupTwoUsecase } from "../use-case/AccountGroupTwo.use-case/update-AccountGroupTwo.use-case";
import { deleteAccountGroupTwoUsecase } from "../use-case/AccountGroupTwo.use-case/delete-AccountGroupTwo.use-case";
import { searchAccountGroupTwoUsecase } from "../use-case/AccountGroupTwo.use-case/search-AccountGroupTwo.usecase";
import { accountGroupTwoCodeGeneratorSchema, accountGroupTwoSchema, deleteAccountGroupTwoSchema, getAccountGroupTwoAllDataInThatCompanySchema, searchAccountGroupTwoSchema, updateAccountGroupTwoSchema } from "../zod/accountGroupTwo.schema";
import { createAccountGroupTwoUsecase } from "../use-case/AccountGroupTwo.use-case/create-AccountGroupTwo.use-case";
import { getAccountGroupTwoAllDataInThatCompanyUseCase } from "../use-case/AccountGroupTwo.use-case/get-AccountGroupTwo.usecase";

export const accountGroupTwoController = {

  async createAccountGroupTwo(request: Request, response: Response) {
    try {
      const payload = accountGroupTwoSchema.parse(request.body);
      console.log(payload);
      console.log(payload);
      if (!request.auth?.companyId) {
        return response.status(401).json({ success: false });
      }

      const result = await createAccountGroupTwoUsecase(
        { ...payload, request },
        request.auth.companyId,
      );

      return response.status(201).json({
        success: true,
        data: result,
      });
    } catch (e: any) {
      // validation error
      logger.warn("zod----------\n" + e);
      if (e.name === "ZodError") {
        return response.status(400).json({
          success: false,
          errors: e.errors,
        });
      }
      logger.warn("primsa----------\n" + e);

      // prisma examples
      if (e.code === "P2002") {
        return response.status(409).json({
          success: false,
          message: "Duplicate entry",
        });
      }
      logger.warn("rest----------\n" + e);

      return response.status(500).json({
        success: false,
      });
    }
  },


  async getAccountGroupTwoAllDataInThatCompany(
    request: Request,
    response: Response,
  ) {
    try {
      const payload = getAccountGroupTwoAllDataInThatCompanySchema.parse(
        request.body,
      );
      const data: any = {};

      if (!request.auth?.companyId) {
        return response.status(401).json({ success: false });
      }
      if (!payload.page) {
        data.page = 1;
      }
      else {
        data.page = payload.page
      }
      if (!payload.limit) {
        data.limit = 20;
      }
      else {
        data.limit = payload.limit
      }

      const result = await getAccountGroupTwoAllDataInThatCompanyUseCase(
        data,
        request.auth.companyId,
      );

      return response.status(200).json({
        success: true,
        data: result,
      });
    } catch (e: unknown) {
      if (e instanceof ZodError) {
        return response.status(400).json({
          success: false,
          errors: e.issues,
        });
      }

      if (e instanceof Prisma.PrismaClientKnownRequestError) {
        if (e.code === "P2002") {
          return response.status(409).json({
            success: false,
            message: "Duplicate entry",
          });
        }

        if (e.code === "P2025") {
          return response.status(404).json({
            success: false,
            message: "Record not found",
          });
        }

        if (e.code === "P2003") {
          return response.status(409).json({
            success: false,
            message: "Invalid reference",
          });
        }
      }

      return response.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },

  async updateAccountGroupTwo(request: Request, response: Response) {
    try {
      const payload = updateAccountGroupTwoSchema.parse(request.body);
      console.log(payload);
      if (!request.auth?.companyId) {
        return response.status(401).json({ success: false });
      }

      const result = await updateAccountGroupTwoUsecase(
        { ...payload, request },
        request.auth.companyId,
      );

      return response.status(200).json({
        success: true,
        data: result,
      });
    } catch (e: unknown) {
      if (e instanceof ZodError) {
        return response.status(400).json({
          success: false,
          errors: e.issues,
        });
      }

      if (e instanceof Prisma.PrismaClientKnownRequestError) {
        if (e.code === "P2002") {
          return response.status(409).json({
            success: false,
            message: "Duplicate entry",
          });
        }

        if (e.code === "P2025") {
          return response.status(404).json({
            success: false,
            message: "Record not found",
          });
        }

        if (e.code === "P2003") {
          return response.status(409).json({
            success: false,
            message: "Invalid reference",
          });
        }
      }

      return response.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },

  async deleteAccountGroupTwo(request: Request, response: Response) {
    try {
      const payload = deleteAccountGroupTwoSchema.parse(request.body);
      if (!request.auth?.companyId) {
        return response.status(401).json({ success: false });
      }

      const result = await deleteAccountGroupTwoUsecase(
        { ...payload, request },
        request.auth.companyId,
      );

      return response.status(200).json({
        success: true,
        data: result,
      });
    } catch (e: unknown) {
      if (e instanceof ZodError) {
        return response.status(400).json({
          success: false,
          errors: e.issues,
        });
      }
      

      if (e instanceof Prisma.PrismaClientKnownRequestError) {
        switch (e.code) {
          case "P2025": // Record not found
            return response.status(404).json({
              success: false,
              message: "Account group one not found",
            });

          case "P2003": // FK constraint
            return response.status(409).json({
              success: false,
              message: "Cannot delete: account group one is in use",
            });

          default:
            return response.status(400).json({
              success: false,
              message: "Database error",
              code: e.code,
            });
        }
      }

      logger.error(e); 

      return response.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },

  async searchAccountGroupTwo(request: Request, response: Response) {
    try {
      const search = searchAccountGroupTwoSchema.parse(request.body);

      if (!request.auth?.companyId) {
        return response.status(401).json({ success: false });
      }

      const result = await searchAccountGroupTwoUsecase(
        { ...search, request },
        request.auth.companyId,
      );

      return response.status(200).json({
        success: true,
        data: result,
      });
    } catch (e: unknown) {
      if (e instanceof ZodError) {
        return response.status(400).json({
          success: false,
          errors: e.issues,
        });
      }

      if (e instanceof Prisma.PrismaClientKnownRequestError) {
        switch (e.code) {
          case "P2025": // Record not found
            return response.status(404).json({
              success: false,
              message: "Account group one not found",
            });

          case "P2003": // FK constraint
            return response.status(409).json({
              success: false,
              message: "Cannot delete: account group one is in use",
            });

          default:
            return response.status(400).json({
              success: false,
              message: "Database error",
              code: e.code,
            });
        }
      }

      logger.error(e); // don't skip this

      return response.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },
  async accountGroupTwoCodeGenerator(request: Request, response: Response) {
    const { accountGroupTwoName } = accountGroupTwoCodeGeneratorSchema.parse(request.body);
    if (!request.auth?.companyId) {
      return response.status(401).json({ success: false });
    }
    const code = await codeGenerator(accountGroupTwoName);
    console.log(code);
    return response.status(200).json({
      success: true,
      code,
    });
  },
};
