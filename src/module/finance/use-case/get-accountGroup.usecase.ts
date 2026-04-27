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
