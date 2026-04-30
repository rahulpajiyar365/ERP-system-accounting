import { z } from "zod";

export const accountGroupTwoSchema = z.object({
  accountGroupTwoName: z.string().min(2, "Minimum length is 2")
    .max(60, "Maximum length is 60")
    .regex(/^[A-Za-z]+$/, "Only alphabets allowed"),
  code: z.string().min(1).max(8),
  accountGroupOneId: z.string(),
});

export const updateAccountGroupTwoSchema = z.object({
  accountGroupTwoId: z.string(),
  accountGroupOneId: z.string(),
}).strict();

export const deleteAccountGroupTwoSchema = z.object({
  accountGroupTwoId: z.string()
});
export const searchAccountGroupTwoSchema = z.object({
  search: z.string().min(1)
})
export const accountGroupTwoCodeGeneratorSchema = z.object({
  accountGroupTwoName: z.string()
})

export const getAccountGroupTwoAllDataInThatCompanySchema = z.object({
  page: z.number().int().positive().optional(),
  limit: z.number().int().positive().optional()
});

