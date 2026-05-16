import { ZodError } from "zod";
import { ValidationError } from "./errors.js";

export const validate = (schema, data) => {
  const result = schema.safeParse(data);

  if (!result.success) {
    throw new ValidationError(
      result.error.errors.map((err) => ({
        field: err.path.join("."),
        message: err.message,
      }))
    );
  }

  return result.data;
};