import { z } from "zod";

export const accountGroupOneSchema = z.object({
  accountGroupOneName: z.string().min(2, "Minimum length is 2")
    .max(60, "Maximum length is 60")
    .regex(/^[A-Za-z]+$/, "Only alphabets allowed"),
  code: z.string().min(1).max(8),
  subAccountGroupId: z.string(),
});

export const updateAccountGroupOneSchema = z.object({
  accountGroupOneId: z.string(),
  subAccountGroupId: z.string(),
}).strict();

export const deleteAccountGroupOneSchema = z.object({
  accountGroupOneId: z.string()
});
export const searchAccountGroupOneSchema = z.object({
  search: z.string().min(1)
})
export const accountGroupOneCodeGeneratorSchema = z.object({
  accountGroupOneName: z.string()
})

export const getAccountGroupOneAllDataInThatCompanySchema = z.object({
  page: z.number().int().positive().optional(),
  limit: z.number().int().positive().optional()
});
