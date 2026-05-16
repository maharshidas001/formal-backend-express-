import { SignJWT, jwtVerify } from "jose";
import { ENV_CONF } from "../utils/env.js";
import { UnauthorizedError } from "../utils/errors.js";

const secret = new TextEncoder().encode(ENV_CONF.tokenSecret);

export const signToken = async (payload) => {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("7d")
    .sign(secret);
};

export const verifyToken = async (token) => {
  try {
    const { payload } = await jwtVerify(token, secret);

    return payload;
  } catch (error) {
    throw new UnauthorizedError("Invalid or expired token");
  }
};