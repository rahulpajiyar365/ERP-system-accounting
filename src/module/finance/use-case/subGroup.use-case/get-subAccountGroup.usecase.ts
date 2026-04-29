import { getSubAccountGroupAllDataInThatCompanyDTO } from "../../dto/subAccountGroup.dto";
import { subAccountGroupRepository } from "../../repository/subAccountGroup.repository";



export const getSubAccountGroupAllDataInThatCompanyUseCase = async (
  params: {
    request: Request;
  } & getSubAccountGroupAllDataInThatCompanyDTO,
  companyId: string
) => {
  const data = params

  const searchData = await subAccountGroupRepository.getSubAccountGroupAllDataInThatCompany(data, companyId)
  return searchData;
} 