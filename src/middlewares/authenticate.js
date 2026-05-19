import { redis } from "../lib/redis.js";
import { catchAsync } from "../lib/catchAsync.js";
import { getUserWithoutPasswordService } from "../service/auth.service.js";
import { verifyToken } from "../lib/jose.js";
import { UnauthorizedError, ValidationError } from "../utils/errors.js";

// Authenticate middleware
export const authenticate = catchAsync(async (req, res, next) => {
  const token = req?.cookies.authTokenFormal;

  if (!token) {
    throw new ValidationError([], 'No token provided!');
  }

  const payload = await verifyToken(token.token);
  const jti = payload.jti;

  if (!jti) {
    throw new UnauthorizedError('Inavlid token!');
  }

  // check redis if the token is blacklisted
  const isBlacklisted = await redis.get(`blacklist:${jti}`);

  if (isBlacklisted) {
    throw new UnauthorizedError('Token has been revoked!');
  }

  // const isUserExisted = await getUserWithoutPasswordService({ email: payload.email });

  // if (!isUserExisted.id) {
  //   throw new UnauthorizedError('The user is not exists!');
  // }

  req.user = payload;
  next();
});