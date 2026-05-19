import {
  getUserService,
  createUserService,
} from "../service/auth.service.js";
import { signToken, verifyToken } from '../lib/jose.js';
import {
  loginUserSchema,
  registerUserSchema
} from '../validators/auth.validator.js';
import { validate } from '../utils/validate.js';
import {
  ConflictError,
  InternalServerError,
  UnauthorizedError
} from "../utils/errors.js";
import { hash, compare } from "bcryptjs";
import { catchAsync } from "../lib/catchAsync.js";
import { cookieOption } from "../utils/constants.js";

// ------------------- Register User ------------------------
export const registerUser = catchAsync(async (req, res) => {
  // validate data
  const validatedData = validate(registerUserSchema, req.body);
  const { name, email, password } = validatedData;

  // check if the user is already exists
  const isUserExists = await getUserService({ email });

  if (isUserExists?.id) {
    throw new ConflictError('User with this email already exists!');
  };

  // hash the password
  const hashedPassword = await hash(password, 10);

  // create the user
  const createdUser = await createUserService({ name, email, password: hashedPassword });

  if (!createdUser.id) {
    throw new InternalServerError('Failed to create user!');
  }

  // sign a new token
  const { token } = await signToken(createdUser);

  return res
    .cookie('authTokenFormal', token, cookieOption)
    .status(201)
    .json({
      success: true,
      statusCode: 201,
      message: "User Created.",
      data: null
    });
});

// ---------------------- Login User -------------------------
export const loginUser = catchAsync(async (req, res) => {
  // validate data
  const validatedData = validate(loginUserSchema, req.body);
  const { email, password } = validatedData;

  // check if the user already exist or not
  const isUserExists = await getUserService({ email });

  if (!isUserExists?.id) {
    throw new UnauthorizedError('Invalid email or password!');
  }
});