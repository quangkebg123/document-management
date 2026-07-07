// schema.ts

import { z } from "zod";

export const documentSchema = z.object({
  code: z.string().min(1, "Code is required").max(20, "Maximum 20 characters"),

  title: z
    .string()
    .min(1, "Title is required")
    .max(100, "Maximum 100 characters"),

  category: z.string().min(1, "Category is required"),

  status: z.enum(["ACTIVE", "INACTIVE"]),

  createdBy: z.string().min(1, "Created By is required").max(50),
});

export type DocumentFormValues = z.infer<typeof documentSchema>;
