import type { Request, Response } from "express";

import { ZodError } from "zod";
import { Prisma } from "../../../../prisma/generated/client";
import { logger } from "../../../config/logger";
import { createAccountGroupOneUsecase } from "../use-case/AccountGroupOne.use-case/create-AccountGroupOne.use-case";
import { getAccountGroupOneAllDataInThatCompanyUseCase } from "../use-case/AccountGroupOne.use-case/get-AccountGroupOne.usecase";
import { deleteAccountGroupOneUsecase } from "../use-case/AccountGroupOne.use-case/delete-AccountGroupOne.use-case";
import { accountGroupOneSchema, deleteAccountGroupOneSchema,searchAccountGroupOneSchema, accountGroupOneCodeGeneratorSchema, updateAccountGroupOneSchema, getAccountGroupOneAllDataInThatCompanySchema } from "../zod/accountGroupOne.schema";
import { updateAccountGroupOneUsecase } from "../use-case/AccountGroupOne.use-case/update-AccountGroupOne.use-case";
import { searchAccountGroupOneUsecase } from "../use-case/AccountGroupOne.use-case/search-AccountGroupOne.usecase";
import { codeGenerator } from "../use-case/codeGenerator.usecase";

export const accountGroupOneController = {

  async createAccountGroupOne(request: Request, response: Response) {
    try {
      const payload = accountGroupOneSchema.parse(request.body);
      console.log(payload);
      console.log(payload);
      if (!request.auth?.companyId) {
        return response.status(401).json({ success: false });
      }

      const result = await createAccountGroupOneUsecase(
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


  async getAccountGroupOneAllDataInThatCompany(
    request: Request,
    response: Response,
  ) {
    try {
      const payload = getAccountGroupOneAllDataInThatCompanySchema.parse(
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

      const result = await getAccountGroupOneAllDataInThatCompanyUseCase(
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

  async updateAccountGroupOne(request: Request, response: Response) {
    try {
      const payload = updateAccountGroupOneSchema.parse(request.body);
      console.log(payload);
      if (!request.auth?.companyId) {
        return response.status(401).json({ success: false });
      }

      const result = await updateAccountGroupOneUsecase(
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

  async deleteAccountGroupOne(request: Request, response: Response) {
    try {
      const payload = deleteAccountGroupOneSchema.parse(request.body);
      if (!request.auth?.companyId) {
        return response.status(401).json({ success: false });
      }

      const result = await deleteAccountGroupOneUsecase(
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

  async searchAccountGroupOne(request: Request, response: Response) {
    try {
      const search = searchAccountGroupOneSchema.parse(request.body);

      if (!request.auth?.companyId) {
        return response.status(401).json({ success: false });
      }

      const result = await searchAccountGroupOneUsecase(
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
  async accountGroupOneCodeGenerator(request: Request, response: Response) {
    const { accountGroupOneName } = accountGroupOneCodeGeneratorSchema.parse(request.body);
    if (!request.auth?.companyId) {
      return response.status(401).json({ success: false });
    }
    const code = await codeGenerator(accountGroupOneName);
    console.log(code);
    return response.status(200).json({
      success: true,
      code,
    });
  },
};
