<<<<<<< HEAD
import { accountGroupRepository } from "../repository/accountGroup.repository";

export const getAccountGroupUsecase = async (params: {
  sortField?: "groupName" | "code" | "schedule" | "primaryGroup";
  sortOrder?: "asc" | "desc";
},companyId:string) => {
  const { sortField="schedule", sortOrder="asc" } = params;

  const data = await accountGroupRepository.getAccountGroup({
    sortField,
    sortOrder,

  },companyId);

  return data;
};
=======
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
>>>>>>> subaccount-controller
