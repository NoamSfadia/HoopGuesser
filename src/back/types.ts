export interface Player {
  id: number;
  name: string;
  position: "PG" | "SG" | "SF" | "PF" | "C";
  iconic_team: string;
  height_cm: number;
  career_ppg: number;
  career_rpg: number;
  career_apg: number;
  rings: number;
  mvp_awards: number;
  is_active: boolean;
}

export type StatCategory = "career_ppg" | "career_rpg" | "career_apg" | "height_cm" | "rings" | "mvp_awards";

export type HintResult = "correct" | "higher" | "lower" | "wrong";

export interface CategoryHint {
  value: number | string;
  result: HintResult;
}

export interface GuessResult {
  player: Player;
  targetName: string;       // ← always return the daily player's name
  hints: {
    position:    CategoryHint;  // ← was HintResult
    iconic_team: CategoryHint;  // ← was HintResult
    height_cm:   CategoryHint;
    career_ppg:  CategoryHint;
    career_rpg:  CategoryHint;
    career_apg:  CategoryHint;
    rings:       CategoryHint;
    mvp_awards:  CategoryHint;
  };
  correct: boolean;
}
