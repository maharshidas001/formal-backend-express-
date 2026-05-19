import { SignJWT, jwtVerify } from "jose";
import { ENV_CONF } from "../utils/env.js";
import { UnauthorizedError } from "../utils/errors.js";

const secret = new TextEncoder().encode(ENV_CONF.tokenSecret);

export const signToken = async (payload) => {
  const jti = crypto.randomUUID();

  const token = await new SignJWT({
    sub: payload.id,
    email: payload.email,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .setJti(jti)
    .sign(secret);

  return { token, jti }
};

export const verifyToken = async (token) => {
  try {
    const { payload } = await jwtVerify(token, secret);

    return payload;
  } catch (error) {
    throw new UnauthorizedError("Invalid or expired token");
  }
};