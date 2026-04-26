import { Request, Response } from "express";
import { accountGroupDto } from "../dto/accountgroup.dto";
import { accountGroupSchmea } from "../zod/accountGroup.schema";
import { createAccountGroupUsecase } from "../use-case/create-accountGroup.usecase";
import { success } from "zod";


export const accountGroupController={
    async createAccountGroup(request:Request, response:Response){
        const payload:accountGroupDto=accountGroupSchmea.parse(request.body);
        const companyId:string=request!.auth!.companyId
        console.warn(companyId +"\n")
        const result = await createAccountGroupUsecase({
              ...payload,
              request,
            },
        companyId);

         response.status(200).json({success:true});

    }
}