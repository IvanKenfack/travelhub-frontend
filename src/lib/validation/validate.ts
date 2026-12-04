import { z } from "zod";

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

export function validateWith<T>(schema: z.ZodType<T>, input: unknown):
  | { data: T; errors: null }
  | { data: null; errors: FieldErrors<T> } {
  const result = schema.safeParse(input);
  if (result.success) return { data: result.data, errors: null };

  const errors: FieldErrors<T> = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0] as keyof T | undefined;
    if (key !== undefined && !errors[key]) errors[key] = issue.message;
  }
  return { data: null, errors };
}
