import { prisma } from "../../../config/prisma";

export const subAccountGroupRepository = {
  createSubAccountGroup(data: {
    subGroupName: string;
    code: string;
    accountGroupId: string;
    companyId: string;
  }) {
    return prisma.accountSubGroup.create({
      data,
    });
  },

  async getSubAccountGroupAllDataInThatCompany(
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

    const [data, total] = await Promise.all([
      prisma.accountSubGroup.findMany({
        where: { companyId },
        skip,
        take: safeLimit,
        orderBy: {
          createdAt: "desc",
        },
        select: {
          id: true,
          subGroupName: true,
          code: true,
          createdAt: true,
        },
      }),
      prisma.accountSubGroup.count({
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

  searchSubAccountGroup(params: { search?: string; companyId: string }) {
    const { search, companyId } = params;

    return prisma.accountSubGroup.findMany({
      where: {
        companyId,
        subGroupNameId

        ...(search && {
          OR: [
            {
              subGroupName: {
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
        subGroupName: "asc",
      },
    });
  },

  deleteSubAccountGroup(data: {
    subAccountGroupId: string;
    companyId: string;
  }) {
    return prisma.accountSubGroup.delete({
      where: {
        id_companyId: {
          id: data.subAccountGroupId,
          companyId: data.companyId,
        },
      },
    });
  },

  updateSubAccountGroup(data: {
    subAccountGroupId: string;
    companyId: string;
    accountGroupId?: string;
  }) {
    const updateData: any = {};

    if (data.accountGroupId != null) {
      updateData.accountGroupId = data.accountGroupId;
    }

    if (Object.keys(updateData).length === 0) {
      throw new Error("No fields provided for update");
    }

    return prisma.accountSubGroup.update({
      where: {
        id_companyId: {
          id: data.subAccountGroupId,
          companyId: data.companyId,
        },
      },
      data: updateData,
    });
  },
};
