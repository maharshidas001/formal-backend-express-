import { ENV_CONF } from "./env.js";

export const cookieOption = {
  httpOnly: true,
  secure: ENV_CONF.nodeEnv === 'production',
  sameSite: "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000
};