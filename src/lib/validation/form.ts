import { ApiError } from "@/lib/api-error";
import type { z } from "zod";
import { fieldErrors } from "./schemas";
export function validateForm<Schema extends z.ZodType>(
  schema: Schema,
  values: unknown,
): z.output<Schema> {
  const parsed = schema.safeParse(values);
  if (!parsed.success)
    throw new ApiError(
      "Please check the highlighted fields.",
      422,
      fieldErrors(parsed.error),
    );
  return parsed.data;
}
