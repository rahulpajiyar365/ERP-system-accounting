import type { PrimaryGroup } from "../../../../prisma/generated/client";

// enum PrimaryGroup {
//   ASSETS,
//   LIABILITIES,
//   INCOME,
//   EXPENDITURE,
//   EQUITY
// }

export type accountGroupDto = {
    groupName:string,
    code:string,
    schedule:number,
    primaryGroup:PrimaryGroup
};
export type deleteAccountGroupDto={
    accountGroupId:string
}

export type updateAccountGroupDto={
    accountGroupId: string;
    schedule?: number;
    primaryGroup?: PrimaryGroup;
}
export type searchAccountGroupDataDto={
    search:string;
}
export type getAccountGroupAllDataInThatCompanyDTO={
    limit?:number;
    page?:number;
}