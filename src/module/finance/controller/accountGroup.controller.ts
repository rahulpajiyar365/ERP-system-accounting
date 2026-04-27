import { Request, Response } from "express";
import { accountGroupDto } from "../dto/accountgroup.dto";
import { accountGroupSchmea } from "../zod/accountGroup.schema";
import { createAccountGroupUsecase } from "../use-case/create-accountGroup.usecase";
import { getAccountGroupUsecase } from "../use-case/get-accountGroup.usecase";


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