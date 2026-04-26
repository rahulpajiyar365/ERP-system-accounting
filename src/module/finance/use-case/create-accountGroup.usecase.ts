import { accountGroupDto } from "../dto/accountgroup.dto";
import { accountGroupRepository } from "../repository/accountGroup.repository";



export const createAccountGroupUsecase=async  (
  params: {
    request: Request;
  } & accountGroupDto,
  companyId:string
)=>{
    const {groupName,schedule,code,primaryGroup} = params

    const user = await accountGroupRepository.createAccountGroup({
           groupName,schedule,code,primaryGroup,companyId   })
     console.warn("\n--------------\n"+user +"\n")
     
      return user;
    
    
}