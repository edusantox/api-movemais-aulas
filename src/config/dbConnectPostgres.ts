import "dotenv/config";

import { AsyncLocalStorage } from "node:async_hooks";

import { PrismaClient } from "../generated/prisma/client.js";

import { PrismaPg } from "@prisma/adapter-pg";

import pg from "pg";

export const rlsStorage = new AsyncLocalStorage<string>();

const connectionString = process.env.POSTGRES_URL;

if (!connectionString || !URL.canParse(connectionString) || new URL(connectionString).searchParams.get("schema") !== "movemais") {
    throw new Error("Use a POSTGRES_URL do MoveMais com o parâmetro schema=movemais.");
}

const pool = new pg.Pool ({ connectionString });

const adapter = new PrismaPg(pool, { schema: "movemais" });

const basePrisma = new PrismaClient ({adapter});

const prisma = basePrisma.$extends({
    query:{
        exercicio:{
           async $allOperations({args, query}) {
            const userId = rlsStorage.getStore();

            if(!userId){
                return query (args);
            }

            const [,result] = await basePrisma.$transaction([
                basePrisma.$executeRaw `SELECT set_config('app.current_user_id', ${userId}, true)`,
                query(args),
            ]);

            return result;
           }
        }
    }
})

export default prisma;
