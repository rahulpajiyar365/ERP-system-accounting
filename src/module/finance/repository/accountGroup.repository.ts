import type { PrimaryGroup } from "../../../../prisma/generated/client";

import { prisma } from "../../../config/prisma";

export const accountGroupRepository={
  createAccountGroup(data: {
    groupName: string;
    code: string;
    schedule: number;
    primaryGroup: PrimaryGroup;
    companyId:string
  }) {
    return prisma.accountGroup.create({
      data,
    });
  },


}