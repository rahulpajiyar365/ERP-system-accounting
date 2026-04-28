import { Request } from "express";
import { updateSubAccountGroupDto } from "../../dto/subAccountGroup.dto";
import { subAccountGroupRepository } from "../../repository/subAccountGroup.repository";

export const updatesubAccountGroupUsecase = async (
  params: {
    request: Request;
  } & updateSubAccountGroupDto,
  companyId: string,
) => {
  const data: any = {};
  const { accountGroupId, subAccountGroupId } = params;

  if (accountGroupId != null) {
    data.accountGroupId = accountGroupId;
  }
  if (subAccountGroupId != null) {
    data.subAccountGroupId = subAccountGroupId;
  }

  data.companyId = companyId;
  const updatedData =
    await subAccountGroupRepository.updateSubAccountGroup(data);
  return updatedData;
};
