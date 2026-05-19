import { config } from "dotenv";
config();

const _envConf = {
  name: process.env.NAME,
  port: process.env.PORT,
  nodeEnv: process.env.NODE_ENV,
  tokenSecret: process.env.TOKEN_SECRET,
  dbUrl: process.env.DATABASE_URL,
  redisUrl: process.env.UPSTASH_REDIS_REST_URL,
  redisToken: process.env.UPSTASH_REDIS_REST_TOKEN,
};

export const ENV_CONF = Object.freeze(_envConf);