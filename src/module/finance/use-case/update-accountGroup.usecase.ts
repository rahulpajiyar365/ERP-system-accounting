import { updateAccountGroupDto } from "../dto/accountgroup.dto";
import { accountGroupRepository } from "../repository/accountGroup.repository";



export const updateAcountGroupUsecase=async  (
  params: {
    request: Request;
  } & updateAccountGroupDto,
  companyId:string
)=>{
    const data:any={};
    const {accountGroupId,schedule,primaryGroup} = params
    if(accountGroupId!=null ){
        data.accountGroupId=accountGroupId
    };
    if(schedule!=null  ){
        data.schedule=schedule
    };
    if( primaryGroup!=null ){
        data.primaryGroup=primaryGroup
    };
    data.companyId=companyId
    const updatedData = await accountGroupRepository.updateAccountGroup(data);
    return updatedData; 
}