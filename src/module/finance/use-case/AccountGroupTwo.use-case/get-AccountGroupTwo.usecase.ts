import { getAccountGroupTwoAllDataInThatCompanyDTO } from "../../dto/accountGroupTwo";
import { AccountGroupTwoRepository } from "../../repository/accountGroupTwo.repository";

export const getAccountGroupTwoAllDataInThatCompanyUseCase = async (
  params: getAccountGroupTwoAllDataInThatCompanyDTO,
  companyId: string
) => {
  const data = params;

  const searchData = await AccountGroupTwoRepository.getAccountGroupTwoAllDataInThatCompany(data, companyId);
  return searchData;
};