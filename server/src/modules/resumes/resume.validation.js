import { z } from "zod";

export const createResumeSchema = z.object({
  title: z.string().trim().min(1).max(100).optional(),
  template: z.string().trim().min(1).max(50).optional(),
  content: z.record(z.string(), z.unknown()).optional(),
});

export const updateResumeSchema = z.object({
  title: z.string().trim().min(1).max(100).optional(),
  template: z.string().trim().min(1).max(50).optional(),
  content: z.record(z.string(), z.unknown()).optional(),
});
