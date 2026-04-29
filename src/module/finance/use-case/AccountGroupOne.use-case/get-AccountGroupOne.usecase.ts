import { getSubAccountGroupAllDataInThatCompanyDTO } from "../../dto/subAccountGroup.dto";
import { subAccountGroupRepository } from "../../repository/subAccountGroup.repository";



export const getSubAccountGroupAllDataInThatCompanyUseCase = async (
  params: getSubAccountGroupAllDataInThatCompanyDTO,
  companyId: string
) => {
  const data = params

  const searchData = await subAccountGroupRepository.getSubAccountGroupAllDataInThatCompany(data, companyId)
      return searchData; 
  } 