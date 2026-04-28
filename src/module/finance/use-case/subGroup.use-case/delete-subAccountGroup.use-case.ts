import { Request } from "express";
import { deleteSubAccountGroupDto } from "../../dto/subAccountGroup.dto";
import { subAccountGroupRepository } from "../../repository/subAccountGroup.repository";



export const deltesubAccountGroupUsecase=async  (
  params: {
    request: Request;
  } & deleteSubAccountGroupDto,
  companyId:string
)=>{
    const {subAccountGroupId} = params
    const result = await subAccountGroupRepository.deleteSubAccountGroup({
        subAccountGroupId ,companyId
    });
    return result; 
}
