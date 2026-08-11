import Router from "@koa/router";
import { PlayerRepository } from "./playerRepository";
import { evaluateGuess } from "./gameService";
import { Pool } from "pg";
import { SessionRepository } from "./sessionRepository";
import { error } from "console";

const MAX_GUESSES = 6;

export function createGameRouter(pool: Pool): Router {
  const router = new Router({ prefix: "/api" });
  const repo = new PlayerRepository(pool);
  const sessionRepository = new SessionRepository(pool);

  // GET /api/players/search?q=jordan
  router.get("/players/search", async (ctx) => {
    const q = (ctx.query.q as string) ?? "";
    if (q.length < 2) { ctx.body = []; return; }
    ctx.body = await repo.searchPlayers(q);
  });

  // GET /api/players — full list for autocomplete
  router.get("/players", async (ctx) => {
    const players = await repo.getAllPlayers();
    ctx.body = players.map(({ id, name }) => ({ id, name }));
  });

   router.get("/session", async (ctx) => {
    const sessionId = ctx.cookies.get("session_id");
    if (!sessionId) { ctx.body = null; return; }
    ctx.body = await sessionRepository.getToday(sessionId);
  });
 

  // POST /api/guess  { playerId: number }
  router.post("/guess", async (ctx) => {

     let sessionId = ctx.cookies.get("session_id");
    if (!sessionId) {
      sessionId = crypto.randomUUID();
      ctx.cookies.set("session_id", sessionId, {
        httpOnly: true,
        maxAge: 365 * 24 * 60 * 60 * 1000,
        sameSite: "lax",
      });
    }

    const attempt = await sessionRepository.getToday(sessionId);

    if(attempt?.completed)
    {
      ctx.status = 403;
      ctx.body = {error : "already did today", attempt};
    }
    if(attempt && attempt.guesses.length >= MAX_GUESSES)
    {
      ctx.status = 403;
      ctx.body = {error : "No remaining guesses", attempt};
    }

    const { playerId } = ctx.request.body as { playerId: number };
    if (!playerId) {
      ctx.status = 400;
      ctx.body = { error: "playerId required" };
      return;
    }

    const [guess, target] = await Promise.all([
      repo.getPlayerById(playerId),
      repo.getDailyPlayer(),
    ]);

    if (!guess) {
      ctx.status = 404;
      ctx.body = { error: "Player not found" };
      return;
    }

    ctx.body = evaluateGuess(guess, target);
  });

  // GET /api/daily — returns today's player id (no spoilers)
  router.get("/daily", async (ctx) => {
  try {
    const player = await repo.getDailyPlayer();

    if (!player) {
      ctx.status = 404;
      ctx.body = { error: "No daily player found for today" };
      return;
    }

    ctx.body = { id: player.id };
  } catch (err) {
    console.error("Error in /api/daily:", err);
    ctx.status = 500;
    ctx.body = { error: "Internal server error" };
  }
});

  return router;
}
