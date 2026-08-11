import { Player, GuessResult, HintResult, CategoryHint } from "./types";

function numericHint(guessVal: number, targetVal: number): CategoryHint {
  const result: HintResult =
    guessVal === targetVal ? "correct" : guessVal < targetVal ? "higher" : "lower";
  return { value: guessVal, result };
}

function categoricalHint(guessVal: string, targetVal: string): CategoryHint {
  return {
    value: guessVal,
    result: guessVal === targetVal ? "correct" : "wrong",
  };
}

export function evaluateGuess(guess: Player, target: Player): GuessResult {
  return {
    player: guess,
    targetName: target.name,   // ← always included so frontend can show it
    correct: guess.id === target.id,
    hints: {
      position:    categoricalHint(guess.position,    target.position),
      iconic_team: categoricalHint(guess.iconic_team, target.iconic_team),
      height_cm:   numericHint(guess.height_cm,   target.height_cm),
      career_ppg:  numericHint(guess.career_ppg,  target.career_ppg),
      career_rpg:  numericHint(guess.career_rpg,  target.career_rpg),
      career_apg:  numericHint(guess.career_apg,  target.career_apg),
      rings:       numericHint(guess.rings,        target.rings),
      mvp_awards:  numericHint(guess.mvp_awards,  target.mvp_awards),
    },
  };
}
