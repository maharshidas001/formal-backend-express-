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
  NotFoundError,
  UnauthorizedError
} from "../utils/errors.js";
import { hash, compare } from "bcryptjs";
import { catchAsync } from "../lib/catchAsync.js";
import { cookieOption } from "../utils/constants.js";
import { redis } from "../lib/redis.js";
import { prismaDB } from "../lib/prisma.js";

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
      data: createdUser,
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
    throw new NotFoundError('Invalid email!');
  }

  // compare the user given password with the db hashed password
  const isCorrectPassword = await compare(password, isUserExists.password);

  if (!isCorrectPassword) {
    throw new UnauthorizedError('Invalid Password!');
  }

  // sign a new token
  const token = await signToken({ id: isUserExists.id, email: isUserExists.email });

  return res
    .cookie('authTokenFormal', token, cookieOption)
    .status(200)
    .json({
      success: true,
      statusCode: 200,
      message: "User Loggedin.",
      data: isUserExists,
    });
});

// ----------------------- Logout -------------------------
export const logoutUser = catchAsync(async (req, res) => {
  const token = req?.cookies.authTokenFormal;

  const payload = await verifyToken(token.token);
  console.log(payload)
  const jti = payload.jti;
  const exp = payload.exp; // Unix timestamp (seconds)

  if (!jti) {
    throw new UnauthorizedError('Inavlid token!');
  }

  // calculate how many seconds are left until the token naturally expires
  const now = Math.floor(Date.now() / 1000);
  const ttl = exp - now;

  if (ttl <= 0) {
    // clear cookie before logout
    res.clearCookie('authTokenFormal');

    return res.status(200).json({
      success: true,
      statusCode: 200,
      message: "User logged out.",
      data: null,
    });
  }

  // add the token to the redis to marked as blacklisted
  await redis.set(`blacklist:${jti}`, 'revoked', { ex: ttl });

  // clear cookie
  res.clearCookie('authTokenFormal');

  return res.status(200).json({
    success: true,
    statusCode: 200,
    message: "User logged out.",
    data: null,
  });
});

// ------------------------ Get User -----------------------
export const getUser = catchAsync(async (req, res) => {
  const { id, email } = req?.user;

  const userDetails = await prismaDB.user.findFirst({
    where: {
      email, id
    },
    select: {
      id: true,
      email: true,
      name: true,
      avatar: true,
    }
  });

  return res.status(200).json({
    success: true,
    statusCode: 200,
    message: "User Details.",
    data: userDetails,
  });
});