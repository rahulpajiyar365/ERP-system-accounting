import { searchAccountGroupDataDto } from "../dto/accountgroup.dto";
import { accountGroupRepository } from "../repository/accountGroup.repository";



export const searchAccountGroupUsecase=async  (
  params: {
    request: Request;
  } & searchAccountGroupDataDto,
  companyId:string
)=>{
    const {search} = params
    const searchData = await accountGroupRepository.searchAccountdata({
        search,companyId
    })
    return searchData; 
}