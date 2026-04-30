import { PrimaryGroup } from "../../../../prisma/generated/client";
import { z } from "zod";

export const subAccountGroupSchema = z.object({
  subGroupName: z.string().min(2, "Minimum length is 2")
    .max(60, "Maximum length is 60")
    .regex(/^[A-Za-z]+$/, "Only alphabets allowed"),
  code: z.string().min(1).max(8),
  accountGroupId: z.string(),
});


export const updateSubAccountGroupSchema = z.object({
  subAccountGroupId: z.string(),        
  subGroupName: z.string().min(2).max(60).optional(),
  code: z.string().min(1).max(8).optional(),
}).refine(
  (data) => data.subGroupName != null || data.code != null,
  { message: "Provide at least one field to update" }
)

export const deletesubAccountGroupSchema = z.object({
  subAccountGroupId: z.string()
});
export const searchSubAccountGroupSchema = z.object({
  search: z.string().min(1)
})
export const subGroupCodeGeneratorSchema = z.object({
  subGroupName: z.string().min(1)
})

export const getSubAccountGroupAllDataInThatCompanySchema = z.object({
  page: z.number().int().positive().optional(),
  limit: z.number().int().positive().optional()
});