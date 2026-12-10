// How well does the judge agree with people? Accuracy alone can flatter a judge that always says
// the most common label, so also report Cohen's kappa, which corrects for chance agreement.
import type { Winner } from "./judge.ts";

export interface Agreement {
  /** How many items were compared. */
  n: number;
  /** The share of items where the judge and the person gave the same label, from 0 to 1. */
  accuracy: number;
  /** Cohen's kappa: 1 is perfect agreement, 0 is what chance alone would give. */
  kappa: number;
}

/** Compares the judge's labels with human labels for the same items, in the same order. */
export function agreement(judge: readonly Winner[], human: readonly Winner[]): Agreement {
  void judge;
  void human;
  throw new Error("agreement isn't built yet");
}
