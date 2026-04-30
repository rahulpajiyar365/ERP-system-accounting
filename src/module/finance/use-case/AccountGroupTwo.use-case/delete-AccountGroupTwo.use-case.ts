import { Request } from "express";
import { deleteAccountGroupOneDto } from "../../dto/accountGroupOne";
import { AccountGroupOneRepository } from "../../repository/accountGroupOne.repository";

export const deleteAccountGroupTwoUsecase = async (
  params: {
    request: Request;
  } & deleteAccountGroupTwoDto,
  companyId: string
) => {
  const { accountGroupOneId } = params;
  const result = await AccountGroupTwoRepository.deleteAccountGroupOne({
    accountGroupOneId,
    companyId,
  });
  return result;
};
