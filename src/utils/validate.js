import { ValidationError } from "./errors.js";

export const validate = (schema, data) => {
  const result = schema.safeParse(data);

  if (!result.success) {
    const errors = result.error.issues.map((err) => ({
      field: err.path.length > 0 ? err.path.join(".") : "root",
      message: err.message,
    }));

    throw new ValidationError(errors);
  }

  return result.data;
};