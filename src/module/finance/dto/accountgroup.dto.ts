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
