import { prisma } from "../../../config/prisma";

export const AccountGroupOneRepository = {
  createAccountGroupOne(data: {
    accountGroupOneName: string;
    code: string;
    accountSubGroupId: string;
    companyId: string;
  }) {
    return prisma.accountGroupOne.create({
      data,
    });
  },

  async getAccountGroupOneAllDataInThatCompany(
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
          accountGroupOneName: true,
          code: true,
          accountSubGroupId: true,
          createdAt: true,
        },
      }),
      prisma.accountGroupOne.count({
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

  searchAccountGroupOne(params: { search?: string; companyId: string }) {
    const { search, companyId } = params;

    return prisma.accountGroupOne.findMany({
      where: {
        companyId,

        ...(search && {
          OR: [
            {
              accountGroupOneName: {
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
        accountGroupOneName: "asc",
      },
    });
  },

  deleteAccountGroupOne(data: {
    accountGroupOneId: string;
    companyId: string;
  }) {
    
    return prisma.accountGroupOne.delete({
      where:{
        id:data.accountGroupOneId
      }
    })
  
  },

  async updateAccountGroupOne(data: {
    accountGroupOneId: string;
    companyId: string;
    accountSubGroupId?: string;
  }) {
    const updateData: any = {};

    if (data.accountSubGroupId != null) {
      updateData.accountSubGroupId = data.accountSubGroupId;
    }
    console.log(updateData)

    if (Object.keys(updateData).length === 0) {
      throw new Error("No fields provided for update");
    }

    // return prisma.accountGroupOne.update({
    //   where: {
    //     id_companyId: {
    //       id: data.accountGroupOneId,
    //       companyId: data.companyId,
    //     },
    //   },
    //   data: updateData,
    // });
 
    const result = await prisma.accountGroupOne.updateMany({
  where: { id:data.accountGroupOneId, companyId :data.companyId},  
  data: updateData

})
  return result;
  },
};
