
import { Request } from "express";
import { subAccountGroupDto } from "../../dto/subAccountGroup.dto";
import { subAccountGroupRepository } from "../../repository/subAccountGroup.repository";

export const createAccountGroup1Usecase = async (
  params: {
    request: Request;
  } & subAccountGroupDto,
  companyId: string
) => {
  const { subGroupName, subAccountGroupId, code, accountGroupId } = params;
  
  if (!subGroupName || !code || !accountGroupId) {
    throw new Error("Missing required fields: subGroupName, code, accountGroupId");
  }

  const subAccountGroup = await subAccountGroupRepository.createSubAccountGroup({
    subGroupName,
    subAccountGroupId
    code,
    accountGroupId,
    companyId,
  });
  
  return subAccountGroup;
};