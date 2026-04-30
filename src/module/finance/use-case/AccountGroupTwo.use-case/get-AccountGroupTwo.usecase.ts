import { getAccountGroupOneAllDataInThatCompanyDTO } from "../../dto/accountGroupOne";
import { AccountGroupOneRepository } from "../../repository/accountGroupOne.repository";

export const getAccountGroupTwoAllDataInThatCompanyUseCase = async (
  params: getAccountGroupTwoAllDataInThatCompanyDTO,
  companyId: string
) => {
  const data = params;

  const searchData = await AccountGroupTwoRepository.getAccountGroupTwoAllDataInThatCompany(data, companyId);
  return searchData;
};