import { getAccountGroupAllDataInThatCompanyDTO, searchAccountGroupDataDto } from "../dto/accountgroup.dto";
import { accountGroupRepository } from "../repository/accountGroup.repository";



export const getAccountGroupAllDataInThatCompanyUseCase=async  (
  params: {
    request: Request;
  } & getAccountGroupAllDataInThatCompanyDTO,
  companyId:string
)=>{
    const data = params

    const searchData = await accountGroupRepository.getAccountGroupAllDataInThatCompany(data,companyId)
    return searchData; 
}
