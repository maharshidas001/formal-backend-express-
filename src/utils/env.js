import { config } from "dotenv";
config();

const _envConf = {
  name: process.env.NAME,
  port: process.env.PORT,
  nodeEnv: process.env.NODE_ENV,
  tokenSecret: process.env.TOKEN_SECRET,
  dbUrl: process.env.DATABASE_URL,
};

export const ENV_CONF = Object.freeze(_envConf);