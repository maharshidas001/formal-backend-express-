import { getUserService } from "../service/auth.service.js";
import { signToken, verifyToken } from '../lib/jose.js';
import { ZodError } from "zod";
import { registerUserSchema } from '../validators/auth.validator.js';
import { validate } from '../utils/validate.js';

export const registerUser = async (req, res, next) => {
  try {
    const validatedData = validate(registerUserSchemam, req.body);
    const { name, email, password } = validatedData;
  } catch (error) {
    next(error);
  }
};