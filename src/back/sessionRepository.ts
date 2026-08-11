import { Pool } from "pg";
import { GuessResult } from "./types";

export interface DailyAttempt {
  session_id: string;
  play_date: string;
  guesses: GuessResult[];
  completed: boolean;
  won: boolean;
}

export class SessionRepository {
  constructor(private pool: Pool) {}

  async getToday(sessionId: string): Promise<DailyAttempt | null> {
    const { rows } = await this.pool.query<DailyAttempt>(
      `SELECT * FROM daily_attempts
       WHERE session_id = $1 AND play_date = CURRENT_DATE`,
      [sessionId]
    );
    return rows[0] ?? null;
  }

  async upsertGuess(sessionId: string, guesses: GuessResult[], completed: boolean, won: boolean): Promise<void> {
    await this.pool.query(
      `INSERT INTO daily_attempts (session_id, guesses, completed, won)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (session_id, play_date)
       DO UPDATE SET
         guesses   = $2,
         completed = $3,
         won       = $4,
         updated_at = NOW()`,
      [sessionId, JSON.stringify(guesses), completed, won]
    );
  }
}
