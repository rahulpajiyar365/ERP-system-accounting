import { Request } from "express";
import { accountGroupOneDto } from "../../dto/accountGroupOne";
import { AccountGroupOneRepository } from "../../repository/accountGroupOne.repository";

export const createAccountGroupOneUsecase = async (
  params: {
    request: Request;
  } & accountGroupOneDto,
  companyId: string
) => {
  const { accountGroupOneName, subAccountGroupId, code } = params;

  if (!accountGroupOneName || !code || !subAccountGroupId) {
    throw new Error("Missing required fields: accountGroupOneName, code, subAccountGroupId");
  }

  const accountGroupOne = await AccountGroupOneRepository.createAccountGroupOne({
    accountGroupOneName,
    code,
    accountSubGroupId: subAccountGroupId,
    companyId,
  });

  return accountGroupOne;
};