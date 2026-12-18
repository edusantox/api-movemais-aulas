import "dotenv/config";
import { defineConfig, env } from "prisma/config";

const url = env("POSTGRES_URL");
if (!URL.canParse(url) || new URL(url).searchParams.get("schema") !== "movemais") {
  throw new Error("Use a POSTGRES_URL do MoveMais com o parâmetro schema=movemais.");
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url,
  },
});
