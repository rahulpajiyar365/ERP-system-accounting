import { PrimaryGroup } from "../../../../prisma/generated/client";

import { prisma } from "../../../config/prisma";

export const accountGroupRepository = {
  createAccountGroup(data: {
    groupName: string;
    code: string;
    schedule: number;
    primaryGroup: PrimaryGroup;
  },  companyId: string) {
    return prisma.accountGroup.create({
      data,
    });
  },

    getAccountGroup({
      sortField = "schedule",
      sortOrder = "asc",
    }: {
      sortField?: "groupName" | "code" | "schedule" | "primaryGroup";
      sortOrder?: "asc" | "desc";
    }, companyId: string) {
    return prisma.accountGroup
      .findMany({
        select: {
          groupName: true,
          code: true,
          schedule: true,
          primaryGroup: true,
        },
        where:{companyId: companyId},
        orderBy: {
          [sortField]: sortOrder,
        },
      })
      .then((data) =>
        data.map((item) => ({
          description: item.groupName,
          code: item.code,
          schedule: item.schedule,
          PrimaryGroup: item.primaryGroup,
        })),
      );
  },
};
