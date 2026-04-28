// import { subAccountGroupDto } from "../../dto/subAccountGroup.dto";
// import { subAccountGroupRepository } from "../../repository/subAccountGroup.repository";

// export const createSubAccountGroupUsecase = async (
 
//    params: {
//       request: Request;
//     } & subAccountGroupDto,
//     companyId:string
// ) => {
  
//    const {subGroupName,code,accountGroupId} = params;
//   const subAccountGroup = await subAccountGroupRepository.createSubAccountGroup({subGroupName,code,accountGroupId,companyId});
//   return subAccountGroup;
// };
import { Request } from "express";
import { subAccountGroupDto } from "../../dto/subAccountGroup.dto";
import { subAccountGroupRepository } from "../../repository/subAccountGroup.repository";

export const createSubAccountGroupUsecase = async (
  params: {
    request: Request;
  } & subAccountGroupDto,
  companyId: string
) => {
  const { subGroupName, code, accountGroupId } = params;
  
  if (!subGroupName || !code || !accountGroupId) {
    throw new Error("Missing required fields: subGroupName, code, accountGroupId");
  }

  const subAccountGroup = await subAccountGroupRepository.createSubAccountGroup({
    subGroupName,
    code,
    accountGroupId,
    companyId,
  });
  
  return subAccountGroup;
};