# EngiTrail AI challenge: LLM as a judge

A practice challenge from the [EngiTrail](https://engitrail.com) AI track. Level: **Intermediate**.
Interview type: **coding**.

## The problem

The answers team ships a new prompt every week, and nobody has time to read 500 answers each time.
The plan is to let a model compare the old answer with the new one and say which is better. The
first try went badly: the judge picked whichever answer it saw first about 70% of the time, and its
replies were sometimes chatty paragraphs that the script misread as a win.

Build a judge you can trust, in `src/judge.ts` and `src/agreement.ts`:

- `buildJudgePrompt` writes the rubric prompt.
- `parseVerdict` reads the judge's reply strictly.
- `judgePair` asks twice, swapping the order of A and B, and only counts a winner that wins both
  times. When the two runs disagree, the result is a tie.
- `agreement` checks the judge against human labels with accuracy and Cohen's kappa.

`src/model.ts` already talks to the endpoint. You don't need a paid account: the tests run a
**fake model endpoint** on your own machine (`test/support/fake-model-server.ts`), and each test
scripts how the "judge" answers.

## Constraints

- No new dependencies. Use `callModel` from `src/model.ts` for every model call.
- The system prompt explains the job, lists every rubric criterion, and asks for a last line of
  `Verdict: FIRST`, `Verdict: SECOND` or `Verdict: TIE`. The user message holds the question, then
  `Response 1:` and `Response 2:` with the two answers in the order being judged.
- Judge calls use `temperature: 0`.
- `parseVerdict` is strict. The verdict must be on its own line, it must be the last non-empty
  line, there must be exactly one, and its value must be `FIRST`, `SECOND` or `TIE` (in any letter
  case). Anything else throws a `JudgeError` that keeps the reply.
- A `ModelError` from the endpoint is passed on, never turned into a verdict.
- Keep the exported names and types unchanged.

## Done means

- `judgePair` asks with A first, then with B first, and maps each verdict back to A or B.
- The winner is A or B only when both orders agree, and then `consistent` is true. Any
  disagreement, including a tie in one order and a win in the other, gives `tie` with `consistent`
  false. `verdicts` holds the two raw verdicts in the order they were asked.
- `agreement` returns `n`, `accuracy` and Cohen's kappa. A judge that always gives the most common
  label scores a kappa of 0. When both raters use a single label for everything, kappa is 1.
  Lists of different lengths, or empty lists, throw a `RangeError`.
- The starter tests and the template's own tests pass, and `npm run typecheck` is clean.

## Getting started

New to this? You need [Node.js](https://nodejs.org) 22.18 or newer. Then:

```sh
npm ci
npm test            # the starter tests fail until you build the judge
npm run typecheck
```

To look at the request format by hand, run `npm run fake-model`. It prints two `export` lines and
echoes whatever you send to `http://127.0.0.1:8787/v1/messages`.

1. On GitHub, click **Use this template** to make your own copy of this repository.
2. In EngiTrail, open the challenge and connect your copy.
3. Plan your approach on the challenge's Plan board, then build it on the branch EngiTrail
   creates and open a pull request.

When you submit, EngiTrail runs these tests plus extra checks of the same rules on the commit you
submit. Their code isn't shown, so build to the rules above rather than to the tests.
