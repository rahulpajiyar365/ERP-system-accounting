import { Request, Response } from "express";
import {
  accountGroupSchmea,
  codeGenerateSchema,
  deleteAccountGroupSchema,
  getAccountGroupAllDataInThatCompanySchmea,
  searchAccountGroupSchema,
  updateAccountGroupSchema,
} from "../zod/accountGroup.schema";
import { ZodError } from "zod";
import { Prisma } from "../../../../prisma/generated/client";
import { logger } from "../../../config/logger";
import { createAccountGroupUsecase } from "../use-case/create-accountGroup.usecase";
<<<<<<< HEAD
import { getAccountGroupUsecase } from "../use-case/get-accountGroup.usecase";
=======
import { getAccountGroupAllDataInThatCompanyUseCase } from "../use-case/get-accountGroup.usecase";
import { updateAcountGroupUsecase } from "../use-case/update-accountGroup.usecase";
import { delteAccountGroupUsecase } from "../use-case/delete-accountGroup.usecase";
import { searchAccountGroupUsecase } from "../use-case/search-accountGroup.usecase";
import { codeGenerator } from "../use-case/codeGenerator.usecase";
>>>>>>> subaccount-controller

export const accountGroupController = {
  async createAccountGroup(request: Request, response: Response) {
    try {
      const payload = accountGroupSchmea.parse(request.body);

<<<<<<< HEAD
export const accountGroupController={
    async createAccountGroup(request:Request, response:Response){
        const payload:accountGroupDto=accountGroupSchmea.parse(request.body);
        const companyId:string=request!.auth!.companyId
        const result = await createAccountGroupUsecase({
              ...payload,
              request,
            },
        companyId);
         response.status(200).json({success:true, data: result}
         );
    },

    async getAccountGroup(request: Request, response: Response) {
      try {
        const sortField = request.query.sortField as string;
        const sortOrder = request.query.sortOrder as string;
        if(!request.auth?.companyId)
        return response.status(401).json({success: false});

        const allowedFields = ["groupName", "code", "schedule", "primaryGroup"];
        const allowedOrders = ["asc", "desc"];

        const safeSortField = allowedFields.includes(sortField)
          ? sortField
          : "schedule";

        const safeSortOrder = allowedOrders.includes(sortOrder)
          ? sortOrder
          : "asc";

        const data = await getAccountGroupUsecase({
          sortField: safeSortField as any,
          sortOrder: safeSortOrder as any,
        },request.auth.companyId
    );

        response.status(200).json({
          success: true,
          data,
        });
      } catch (error) {
        console.error(error);
        response.status(500).json({
          success: false,
          message: "Failed to fetch account groups",
        });
      }
    },
};
=======
      if (!request.auth?.companyId) {
        return response.status(401).json({ success: false });
      }

      const result = await createAccountGroupUsecase(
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
  async getAccountGroupAllDataInThatCompany(
    request: Request,
    response: Response,
  ) {
    try {
      const payload = getAccountGroupAllDataInThatCompanySchmea.parse(
        request.body,
      );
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

      const result = await getAccountGroupAllDataInThatCompanyUseCase(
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
  async updateAccountGroup(request: Request, response: Response) {
    try {
      const payload = updateAccountGroupSchema.parse(request.body);

      if (!request.auth?.companyId) {
        return response.status(401).json({ success: false });
      }

      const result = await updateAcountGroupUsecase(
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

  async deleteAccountGroup(request: Request, response: Response) {
    try {
      const payload = deleteAccountGroupSchema.parse(request.body);
      if (!request.auth?.companyId) {
        return response.status(401).json({ success: false });
      }

      const result = await delteAccountGroupUsecase(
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
              message: "Account group not found",
            });

          case "P2003": // FK constraint
            return response.status(409).json({
              success: false,
              message: "Cannot delete: account group is in use",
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

  async searchAccountGroup(request: Request, response: Response) {
    try {
      const search = searchAccountGroupSchema.parse(request.body);

      if (!request.auth?.companyId) {
        return response.status(401).json({ success: false });
      }

      const result = await searchAccountGroupUsecase(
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
              message: "Account group not found",
            });

          case "P2003": // FK constraint
            return response.status(409).json({
              success: false,
              message: "Cannot delete: account group is in use",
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
  async codeGenerate(request: Request, response: Response) {
    const { name } = codeGenerateSchema.parse(request.body);
    if (!request.auth?.companyId) {
      return response.status(401).json({ success: false });
    }
    const code = await codeGenerator(name);
    console.log(code);
    return response.status(200).json({
      success: true,
      code,
    });
  },
};
>>>>>>> subaccount-controller
