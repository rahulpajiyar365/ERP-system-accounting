import { Request } from "express";
import { accountGroupOneDto } from "../../dto/accountGroupOne";
import { AccountGroupOneRepository } from "../../repository/accountGroupOne.repository";

export const createAccountGroupTwoUsecase = async (
  params: {
    request: Request;
  } & accountGroupOneDto,
  companyId: string
) => {
  const { accountGroupTwoName, accountGroupOneId, code } = params;

  if (!accountGroupTwoName || !code || !accountGroupOneId) {
    throw new Error("Missing required fields: accountGroupTwoName, code, subAccountGroupId");
  }

  const accountGroupOne = await AccountGroupOneRepository.createAccountGroupOne({
    accountGroupTwoName,
    code,
    accountGroupOneId: accountGroupOneId,
    companyId,
  });

  return accountGroupOne;
};