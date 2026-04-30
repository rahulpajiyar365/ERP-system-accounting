import { Request } from "express";
import { accountGroupOneDto } from "../../dto/accountGroupOne";
import { AccountGroupTwoRepository } from "../../repository/accountGroupTwo.repository";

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

  const accountGroupTwo = await AccountGroupTwoRepository.createAccountGroupTwo({
    accountGroupTwoName,
    code,
    accountGroupOneId: accountGroupOneId,
    companyId,
  });

  return accountGroupTwo;
};