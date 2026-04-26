import type { PrimaryGroup } from "../../../../prisma/generated/client";

import { prisma } from "../../../config/prisma";

export const accountGroupRepository = {
  createAccountGroup(data: {
    groupName: string;
    code: string;
    schedule: number;
    primaryGroup: PrimaryGroup;
    companyId: string;
  }) {
    return prisma.accountGroup.create({
      data,
    });
  },

  searchAccountdata(params: { search?: string; companyId: string }) {
    const { search, companyId } = params;

    return prisma.accountGroup.findMany({
      where: {
        companyId,

        ...(search && {
          OR: [
            {
              groupName: {
                contains: search,
                mode: "insensitive",
              },
            },
            {
              code: {
                contains: search,
                mode: "insensitive",
              },
            },
          ],
        }),
      },
      orderBy: {
        groupName: "asc",
      },
    });
  },

  deleteAccountData(data: { accountGroupId: string; companyId: string }) {
    return prisma.accountGroup.delete({
      where: {
        id_companyId: {
          id: data.accountGroupId,
          companyId: data.companyId,
        },
      },
    });
  },
  updateAccountGroup(data: {
    accounGroupId: string;
    companyId: string;
    schedule?: number;
    primaryGroup?: PrimaryGroup;
  }) {
    const updateData: any = {};

    if (data.schedule != null) {
      updateData.schedule = data.schedule;
    }

    if (data.primaryGroup != null) {
      updateData.primaryGroup = data.primaryGroup;
    }

    if (Object.keys(updateData).length === 0) {
      throw new Error("No fields provided for update");
    }

    return prisma.accountGroup.update({
      where: {
        id_companyId: {
          id: data.accountGroupId,
          companyId: data.companyId,
        },
      },
      data: updateData,
    });
  },
};
