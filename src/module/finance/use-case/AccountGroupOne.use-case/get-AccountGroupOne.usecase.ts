import { getAccountGroupOneAllDataInThatCompanyDTO } from "../../dto/accountGroupOne";
import { AccountGroupOneRepository } from "../../repository/accountGroupOne.repository";

export const getAccountGroupOneAllDataInThatCompanyUseCase = async (
  params: getAccountGroupOneAllDataInThatCompanyDTO,
  companyId: string
) => {
  const data = params;

  const searchData = await AccountGroupOneRepository.getAccountGroupOneAllDataInThatCompany(data, companyId);
  return searchData;
};