import { Pool } from "pg";
import { Player } from "./types";

export class PlayerRepository {
  constructor(private pool: Pool) {}

  async getAllPlayers(): Promise<Player[]> {
    const { rows } = await this.pool.query<Player>(
      `SELECT * FROM players ORDER BY name ASC`
    );
    return rows;
  }

  async getPlayerById(id: number): Promise<Player | null> {
    const { rows } = await this.pool.query<Player>(
      `SELECT * FROM players WHERE id = $1`,
      [id]
    );
    return rows[0] ?? null;
  }

  async getPlayerByName(name: string): Promise<Player | null> {
    const { rows } = await this.pool.query<Player>(
      `SELECT * FROM players WHERE LOWER(name) = LOWER($1)`,
      [name]
    );
    return rows[0] ?? null;
  }

  async getDailyPlayer(): Promise<Player> {
    // Deterministically pick a player based on current UTC date
    const { rows } = await this.pool.query<Player>(
      `SELECT * FROM players
       ORDER BY (id * 7919 + EXTRACT(DOY FROM NOW())::int) % (SELECT COUNT(*) FROM players)
       LIMIT 1`
    );
    return rows[0];
  }

  async searchPlayers(query: string): Promise<Pick<Player, "id" | "name">[]> {
    const { rows } = await this.pool.query<Pick<Player, "id" | "name">>(
      `SELECT id, name FROM players
       WHERE LOWER(name) LIKE LOWER($1)
       ORDER BY name ASC
       LIMIT 10`,
      [`%${query}%`]
    );
    return rows;
  }
}
