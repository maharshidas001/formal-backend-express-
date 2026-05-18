import { PrismaClient } from "../generated/prisma/client.js";
import pg from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { ENV_CONF } from "../utils/env.js";

const pool = new pg.Pool({
  connectionString: ENV_CONF.dbUrl,
});

const adapter = new PrismaPg(pool);

export const prismaDB = new PrismaClient({
  adapter,
});