import { Request } from "express";
import { updateAccountGroupOneDto } from "../../dto/accountGroupOne";
import { AccountGroupOneRepository } from "../../repository/accountGroupOne.repository";

export const updateAccountGroupOneUsecase = async (
  params: {
    request: Request;
  } & updateAccountGroupOneDto,
  companyId: string,
) => {
  const { accountGroupOneId, subAccountGroupId } = params;

  const updatedData = await AccountGroupOneRepository.updateAccountGroupOne({
    accountGroupOneId,
    companyId,
    accountSubGroupId: subAccountGroupId,
  });
  return updatedData;
};
