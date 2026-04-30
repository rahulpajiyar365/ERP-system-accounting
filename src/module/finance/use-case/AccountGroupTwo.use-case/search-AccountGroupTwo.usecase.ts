import { Request } from "express";
import { AccountGroupOneRepository } from "../../repository/accountGroupOne.repository";
import { searchAccountGroupTwoDataDto } from "../../dto/accountGroupTwo";
import { AccountGroupTwoRepository } from "../../repository/accountGroupTwo.repository";

export const searchAccountGroupTwoUsecase = async (
  params: {
    request: Request;
  } & searchAccountGroupTwoDataDto,
  companyId: string
) => {
  const { search } = params;
  const searchData = await AccountGroupTwoRepository.searchAccountGroupTwo({
    search,
    companyId,
  });
  return searchData;
};