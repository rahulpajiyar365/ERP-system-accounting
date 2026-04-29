import { Request } from "express";
import { searchSubAccountGroupDataDto } from "../../dto/subAccountGroup.dto";
import { subAccountGroupRepository } from "../../repository/subAccountGroup.repository";



export const searchSubAccountGroupUsecase=async  (
  params: {
    request: Request;
  } & searchSubAccountGroupDataDto,
  companyId:string
)=>{
    const {search} = params
    const searchData = await subAccountGroupRepository.searchSubAccountGroup({
        search,companyId
    })
    return searchData; 
}