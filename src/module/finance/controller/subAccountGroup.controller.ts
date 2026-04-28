import type {Request, Response } from "express";

import { ZodError } from "zod";
import { Prisma } from "../../../../prisma/generated/client";
import { logger } from "../../../config/logger";
import { createSubAccountGroupUsecase } from "../use-case/subGroup.use-case/create-subAccountGroup.use-case";
import { getSubAccountGroupAllDataInThatCompanyUseCase } from "../use-case/subGroup.use-case/get-subAccountGroup.usecase";
import { deltesubAccountGroupUsecase } from "../use-case/subGroup.use-case/delete-subAccountGroup.use-case";
import { deletesubAccountGroupSchema, getSubAccountGroupAllDataInThatCompanySchmea, searchSubAccountGroupSchema, subAccountGroupSchema, subGroupCodeGeneratorSchema, updateSubAccountGroupSchema } from "../zod/subAccountGroup.schema";
import { updatesubAccountGroupUsecase } from "../use-case/subGroup.use-case/update-subAccountGroup.use-case";
import { searchSubAccountGroupUsecase } from "../use-case/subGroup.use-case/search-subAccountGroup.usecase";
import { subGroupCodeGenerator } from "../use-case/subGroup.use-case/subGroup-codeGenerator.usecase";

export const subAccountGroupController = {
  
  async createSubAccountGroup(request: Request, response: Response) {
    try {
      const payload = subAccountGroupSchema.parse(request.body);
      console.log(payload);
      if (!request.auth?.companyId) {
        return response.status(401).json({ success: false });
      }

      const result = await createSubAccountGroupUsecase(
        { ...payload, request },
        request.auth.companyId,
      );

      return response.status(201).json({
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

        if (e.code === "P2003") {
          return response.status(409).json({
            success: false,
            message: "Invalid reference — account group does not exist",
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
  
  
  async getSubAccountGroupAllDataInThatCompany(
    request: Request,
    response: Response,
  ) {
    try {
      // Read from query params since this is a GET route (GET requests don't have a body)
      const payload = getSubAccountGroupAllDataInThatCompanySchmea.parse({
        page: request.query.page ? Number(request.query.page) : undefined,
        limit: request.query.limit ? Number(request.query.limit) : undefined,
      });
      const data: any = {};

      if (!request.auth?.companyId) {
        return response.status(401).json({ success: false });
      }
      if (!payload.page) {
        data.page = 1;
      }
      else{
        data.page=payload.page
      }
      if (!payload.limit) {
        data.limit = 20;
      }
      else{
        data.limit=payload.limit
      }

      const result = await getSubAccountGroupAllDataInThatCompanyUseCase(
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

      logger.error(e);

      return response.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },
  async updatesubAccountGroup(request: Request, response: Response) {
    try {
      const payload = updateSubAccountGroupSchema.parse(request.body);

      if (!request.auth?.companyId) {
        return response.status(401).json({ success: false });
      }

      const result = await updatesubAccountGroupUsecase(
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
            message: "Sub account group not found",
          });
        }

        if (e.code === "P2003") {
          return response.status(409).json({
            success: false,
            message: "Invalid reference — account group does not exist",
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

  async deletesubAccountGroup(request: Request, response: Response) {
    try {
      const payload = deletesubAccountGroupSchema.parse(request.body);
      if (!request.auth?.companyId) {
        return response.status(401).json({ success: false });
      }

      const result = await deltesubAccountGroupUsecase(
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
              message: "Sub account group not found",
            });

          case "P2003": // FK constraint
            return response.status(409).json({
              success: false,
              message: "Cannot delete: sub account group is in use",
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

  async searchsubAccountGroup(request: Request, response: Response) {
    try {
      const search = searchSubAccountGroupSchema.parse(request.body);

      if (!request.auth?.companyId) {
        return response.status(401).json({ success: false });
      }

      const result = await searchSubAccountGroupUsecase(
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
              message: "Sub account group not found",
            });

          case "P2003": // FK constraint
            return response.status(409).json({
              success: false,
              message: "Cannot delete: sub account group is in use",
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
  async subGroupCodeGenerator(request: Request, response: Response) {
    try {
      const { subGroupName } = subGroupCodeGeneratorSchema.parse(request.body);
      if (!request.auth?.companyId) {
        return response.status(401).json({ success: false });
      }
      const code = await subGroupCodeGenerator(subGroupName);
      console.log(code);
      return response.status(200).json({
        success: true,
        code,
      });
    } catch (e: unknown) {
      if (e instanceof ZodError) {
        return response.status(400).json({
          success: false,
          errors: e.issues,
        });
      }

      logger.error(e);

      return response.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },
};
