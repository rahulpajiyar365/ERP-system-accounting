import { Request } from "express";
import { deleteAccountGroupOneDto } from "../../dto/accountGroupOne";
import { AccountGroupOneRepository } from "../../repository/accountGroupOne.repository";

export const deleteAccountGroupOneUsecase = async (
  params: {
    request: Request;
  } & deleteAccountGroupOneDto,
  companyId: string
) => {
  const { accountGroupOneId } = params;
  const result = await AccountGroupOneRepository.deleteAccountGroupOne({
    accountGroupOneId,
    companyId,
  });
  return result;
};
