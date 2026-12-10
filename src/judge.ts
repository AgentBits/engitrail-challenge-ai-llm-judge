// Use the model as a judge: show it a question and two answers, and ask which is better.
//
// Models favour whichever answer they see first (position bias), so judgePair asks twice: once
// with A first and once with B first. Only a winner that wins in both orders counts.
import { callModel, type ModelOptions } from "./model.ts";

/** One thing to judge: a question and two candidate answers. */
export interface JudgeItem {
  question: string;
  answerA: string;
  answerB: string;
}

/** What the judge said about the two responses in the order it saw them. */
export type Verdict = "first" | "second" | "tie";

/** The overall result, in terms of A and B. */
export type Winner = "A" | "B" | "tie";

export interface PairResult {
  winner: Winner;
  /** True when both orders gave the same answer. */
  consistent: boolean;
  /** The raw verdicts: [A shown first, B shown first]. */
  verdicts: [Verdict, Verdict];
}

/** The judge's reply couldn't be read as a verdict. */
export class JudgeError extends Error {
  /** The reply that couldn't be parsed. */
  readonly reply: string;

  constructor(message: string, reply: string) {
    super(message);
    this.name = "JudgeError";
    this.reply = reply;
  }
}

/** A sensible default rubric. Each criterion is one line in the judge's instructions. */
export const DEFAULT_RUBRIC: readonly string[] = [
  "Correct: the facts and any steps are right.",
  "Answers the question that was asked.",
  "Clear and no longer than needed.",
];

/**
 * Builds the judge's prompt with `first` shown as Response 1 and `second` as Response 2.
 * The system prompt explains the job, lists every rubric criterion and asks the judge to end with
 * one line: `Verdict: FIRST`, `Verdict: SECOND` or `Verdict: TIE`.
 */
export function buildJudgePrompt(
  question: string,
  first: string,
  second: string,
  rubric: readonly string[] = DEFAULT_RUBRIC,
): { system: string; user: string } {
  void question;
  void first;
  void second;
  void rubric;
  throw new Error("buildJudgePrompt isn't built yet");
}

/** Reads the verdict from the judge's reply, strictly. Throws JudgeError when it can't. */
export function parseVerdict(reply: string): Verdict {
  void reply;
  throw new Error("parseVerdict isn't built yet");
}

/** Judges A against B in both orders and combines the two verdicts. */
export async function judgePair(
  item: JudgeItem,
  options: ModelOptions & { rubric?: readonly string[] },
): Promise<PairResult> {
  void item;
  void options;
  void callModel;
  throw new Error("judgePair isn't built yet");
}
