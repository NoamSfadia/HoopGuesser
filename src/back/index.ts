import "dotenv/config";
import Koa from "koa";
import Router from "@koa/router";
import bodyParser from "koa-bodyparser";
import cors from "@koa/cors";
import { Pool } from "pg";
import { createGameRouter } from "./game";

const app = new Koa();
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

app.use(cors());
app.use(bodyParser());

const router = createGameRouter(pool);
app.use(router.routes());
app.use(router.allowedMethods());

const PORT = Number(process.env.PORT) || 4000;
app.listen(PORT, () => console.log(`🏀 API running on http://localhost:${PORT}`));
