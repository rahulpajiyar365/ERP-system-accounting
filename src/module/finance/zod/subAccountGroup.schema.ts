import { PrimaryGroup } from "../../../../prisma/generated/client";
import { z } from "zod";

export const subAccountGroupSchema = z.object({
  subGroupName: z.string().min(2, "Minimum length is 2")
    .max(60, "Maximum length is 60")
    .regex(/^[A-Za-z]+$/, "Only alphabets allowed"),
  code: z.string().min(1).max(8),
  accountGroupId: z.string(),
});

export const updateSubAccountGroupSchema = z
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

export const deletesubAccountGroupSchema = z.object({
  accountGroupId: z.string()
});
export const searchSubAccountGroupSchema = z.object({
  search: z.string().min(1)
})
export const subGroupCodeGeneratorSchema = z.object({
  subGroupName: z.string().min(1)
})

export const getSubAccountGroupAllDataInThatCompanySchmea = z.object({
  page: z.int().optional(),
  limit: z.int().optional()
});