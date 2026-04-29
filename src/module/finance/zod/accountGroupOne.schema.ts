import { PrimaryGroup } from "../../../../prisma/generated/client";
import { z } from "zod";

export const accountGroupOneSchema = z.object({
  accountGroupOneName: z.string().min(2, "Minimum length is 2")
    .max(60, "Maximum length is 60")
    .regex(/^[A-Za-z]+$/, "Only alphabets allowed"),
  code: z.string().min(1).max(8),
  subAccountGroupId: z.string(),
});

export const updateAccountGroupOneSchema = z
  .object({
    schedule: z.number().int().positive().optional(),
    primaryGroup: z.enum(PrimaryGroup).optional(),
    groupName: z.string().optional()
  })
  .refine(
    (data) =>
      (data.schedule != null && data.primaryGroup == null) ||
      (data.schedule == null && data.primaryGroup != null),
    {
      message: "Provide exactly one of schedule or primaryGroup",
    }
  );

export const deleteAccountGroupOneSchema = z.object({
  accountGroupOneId: z.string()
});
export const searchAccountGroupOneSchema = z.object({
  search: z.string().min(1)
})
export const accountGroupOneCodeGeneratorSchema = z.object({
  accountGroupOneName: z.string()
})

export const getAccountGroupOneAllDataInThatCompanySchmea = z.object({
  page: z.int().optional(),
  limit: z.int().optional()
});