import { Request } from "express";
import { deleteAccountGroupTwoDto } from "../../dto/accountGroupTwo";
import { AccountGroupTwoRepository } from "../../repository/accountGroupTwo.repository";

export const deleteAccountGroupTwoUsecase = async (
  params: {
    request: Request;
  } & deleteAccountGroupTwoDto,
  companyId: string
) => {
  const { accountGroupTwoId } = params;
  const result = await AccountGroupTwoRepository.deleteAccountGroupTwo({
    accountGroupTwoId,
    companyId,
  });
  return result;
};
