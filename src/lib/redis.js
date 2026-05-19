import { Redis } from "@upstash/redis";
import { ENV_CONF } from "../utils/env.js";

export const redis = new Redis({
  url: ENV_CONF.redisUrl,
  token: ENV_CONF.redisToken,
});