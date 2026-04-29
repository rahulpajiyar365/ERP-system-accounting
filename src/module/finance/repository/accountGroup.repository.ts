import { PrimaryGroup } from "../../../../prisma/generated/client";

import { prisma } from "../../../config/prisma";

export const accountGroupRepository = {
<<<<<<< HEAD
=======
 
>>>>>>> subaccount-controller
  createAccountGroup(data: {
    groupName: string;
    code: string;
    schedule: number;
    primaryGroup: PrimaryGroup;
<<<<<<< HEAD
  },  companyId: string) {
=======
    companyId: string;
  }) {
>>>>>>> subaccount-controller
    return prisma.accountGroup.create({
      data,
    });
  },
 async getAccountGroupAllDataInThatCompany(
    params: {
      page?: number;
      limit?: number;
    },
    companyId: string,
  ) {
    const { page = 1, limit = 20 } = params;
    if (!companyId) {
      throw "something went wrong -ci";
    }
    const safeLimit = Math.min(limit, 50);
    const skip = (page - 1) * safeLimit;

<<<<<<< HEAD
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
=======
    const [data, total] = await Promise.all([
      prisma.accountGroup.findMany({
        where: { companyId },
        skip,
        take: safeLimit,
        orderBy: {
          createdAt: "desc",
        },
        select: {
          id: true,
>>>>>>> subaccount-controller
          groupName: true,
          code: true,
          schedule: true,
          primaryGroup: true,
<<<<<<< HEAD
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
=======
          createdAt: true,
        },
      }),
      prisma.accountGroup.count({
        where: { companyId },
      }),
    ]);

    return {
      data,
      meta: {
        total,
        page,
        limit: safeLimit,
        totalPages: Math.ceil(total / safeLimit),
      },
    };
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
    accountGroupId: string;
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
>>>>>>> subaccount-controller
  },
};
