import { prisma } from "../../../config/prisma";

export const AccountGroupTwoRepository = {
  createAccountGroupOne(data: {
    accountGroupTwoName: string;
    code: string;
    accountGroupOneId: string;
    companyId: string;
  }) {
    return prisma.accountGroupTwo.create({
      data,
    });
  },

  async getAccountGroupTwoAllDataInThatCompany(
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
      prisma.accountGroupOne.findMany({
        where: { companyId },
        skip,
        take: safeLimit,
        orderBy: {
          createdAt: "desc",
        },
        select: {
          id: true,
          accountGroupTwoName: true,
          code: true,
          accountSubGroupId: true,
          createdAt: true,
        },
      }),
      prisma.accountGroupTwo.count({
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

  searchAccountGroupTwo(params: { search?: string; companyId: string }) {
    const { search, companyId } = params;

    return prisma.accountGroupOne.findMany({
      where: {
        companyId,

        ...(search && {
          OR: [
            {
              accountGroupTwoName: {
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
        accountGroupTwoName: "asc",
      },
    });
  },

  deleteAccountGroupTwo(data: {
    accountGroupTwoId: string;
    companyId: string;
  }) {
    
    return prisma.accountGroupTwo.delete({
      where:{
        id:data.accountGroupTwoId
      }
    })
  
  },

  async updateAccountGroupTwo(data: {
    accountGroupTwoId: string;
    companyId: string;
    accountGroupOneId?: string;
  }) {
    const updateData: any = {};

    if (data.accountGroupOneId != null) {
      updateData.accountGroupOneId = data.accountGroupOneId;
    }
    console.log(updateData)

    if (Object.keys(updateData).length === 0) {
      throw new Error("No fields provided for update");
    }

    const result = await prisma.accountGroupTwo.updateMany({
  where: { id:data.accountGroupTwoId, companyId :data.companyId},  
  data: updateData

})
  return result;
  },
};
