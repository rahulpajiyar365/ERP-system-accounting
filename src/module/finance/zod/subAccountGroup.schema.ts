import { z } from "zod";

export const subAccountGroupSchema = z.object({
    subGroupName:z.string().min(2, "Minimum length is 2")
                        .max(60, "Maximum length is 60")
                        .regex(/^[A-Za-z][A-Za-z ]*$/, "Only alphabets and spaces allowed"),
    code:z.string().min(1).max(8),
    accountGroupId:z.string(),
});

export const updateSubAccountGroupSchema = z
  .object({
    subAccountGroupId: z.string(),
    subGroupName: z.string().min(2).max(60).optional(),
    code: z.string().min(1).max(8).optional(),
    accountGroupId: z.string().optional(),
  })
  .refine(
    (data) =>
      data.subGroupName != null || data.code != null || data.accountGroupId != null,
    {
      message: "Provide at least one field to update",
    }
  );

export const deletesubAccountGroupSchema=z.object({
    subAccountGroupId:z.string()
});
export const searchSubAccountGroupSchema=z.object({
    search:z.string().min(1)
})
export const subGroupCodeGeneratorSchema=z.object({
    subGroupName:z.string().min(1)
})

export const getSubAccountGroupAllDataInThatCompanySchmea = z.object({
  page:z.number().int().optional(),
  limit:z.number().int().optional()
});