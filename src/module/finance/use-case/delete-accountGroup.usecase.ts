import { deleteAccountGroupDto } from "../dto/accountgroup.dto";
import { accountGroupRepository } from "../repository/accountGroup.repository";



export const delteAccountGroupUsecase=async  (
  params: {
    request: Request;
  } & deleteAccountGroupDto,
  companyId:string
)=>{
    const {accountGroupId} = params
    const user = await accountGroupRepository.deleteAccountData({
        accountGroupId ,companyId
    });
    return user; 
}
