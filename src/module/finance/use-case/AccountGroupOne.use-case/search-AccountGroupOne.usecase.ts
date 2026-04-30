import { Request } from "express";
import { searchAccountGroupOneDataDto } from "../../dto/accountGroupOne";
import { AccountGroupOneRepository } from "../../repository/accountGroupOne.repository";

export const searchAccountGroupOneUsecase = async (
  params: {
    request: Request;
  } & searchAccountGroupOneDataDto,
  companyId: string
) => {
  const { search } = params;
  const searchData = await AccountGroupOneRepository.searchAccountGroupOne({
    search,
    companyId,
  });
  return searchData;
};