import { PrimaryGroup } from "../../../../prisma/generated/client";
import { z } from "zod";

export const accountGroupSchmea = z.object({
    groupName:z.string().min(2, "Minimum length is 2")
                        .max(60, "Maximum length is 60")
                        .regex(/^[A-Za-z]+$/, "Only alphabets allowed"),
    code:z.string().min(1).max(8),
    schedule:z.number().int().positive(),
    primaryGroup: z.enum(PrimaryGroup),
});

export const updateAccountGroupSchema = z
  .object({
    accountGroupId:z.string(),
    schedule: z.number().int().positive().optional(),
    primaryGroup: z.enum(PrimaryGroup).optional(),
    groupName:z.string().optional()
  })
  .refine(
    (data) =>
      (data.schedule != null && data.primaryGroup == null) ||
      (data.schedule == null && data.primaryGroup != null),
    {
      message: "Provide exactly one of schedule or primaryGroup",
    }
  );

export const deleteAccountGroupSchema=z.object({
    accountGroupId:z.string()
});
export const searchAccountGroupSchema=z.object({
    search:z.string().min(1)
})
export const codeGenerateSchema=z.object({
    groupName:z.string().min(1)
})

export const getAccountGroupAllDataInThatCompanySchmea = z.object({
  page:z.number().int().optional(),
  limit:z.number().int().optional()
});