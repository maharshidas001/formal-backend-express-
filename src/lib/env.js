import { config } from "dotenv";
config();

const _envConf = {
  name: process.env.NAME,
  port: process.env.PORT,
  nodeEnv: process.env.NODE_ENV,
};

export const ENV_CONF = Object.freeze(_envConf);