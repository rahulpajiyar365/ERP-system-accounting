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