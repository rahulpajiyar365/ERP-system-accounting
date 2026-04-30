import { Request } from "express";
import { updateAccountGroupOneDto } from "../../dto/accountGroupOne";
import { AccountGroupOneRepository } from "../../repository/accountGroupOne.repository";
import { updateAccountGroupTwoDto } from "../../dto/accountGroupTwo";
import { AccountGroupTwoRepository } from "../../repository/accountGroupTwo.repository";

export const updateAccountGroupTwoUsecase = async (
  params: {
    request: Request;
  } & updateAccountGroupTwoDto,
  companyId: string,
) => {
  const { accountGroupTwoId, accountGroupOneId } = params;

  const updatedData = await AccountGroupTwoRepository.updateAccountGroupTwo({
    accountGroupTwoId,
    companyId,
    accountGroupOneId: accountGroupOneId,
  });
  return updatedData;
};
