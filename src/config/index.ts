import dotenv from "dotenv";
import path from "node:path";

dotenv.config({
  path: path.join(process.cwd(), "/.env"),
});

const config = {
  port: process.env.PORT,
  db_url: process.env.NEON_DB as string,
};

export default config;
