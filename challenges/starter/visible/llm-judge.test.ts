import { afterEach, beforeEach, expect, it } from "vitest";
import { agreement } from "../../../src/agreement";
import { judgePair, parseVerdict } from "../../../src/judge";
import {
  startFakeModelServer,
  type FakeModelServer,
} from "../../../test/support/fake-model-server";

let server: FakeModelServer;
beforeEach(async () => {
  server = await startFakeModelServer();
});
afterEach(async () => {
  await server.close();
});

it("reads the verdict line at the end of the judge's reply", () => {
  expect(parseVerdict("Response 2 is correct and shorter.\nVerdict: SECOND")).toBe("second");
  expect(parseVerdict("Both are fine.\nVerdict: TIE")).toBe("tie");
});

it("picks the answer that wins in both orders", async () => {
  // A fair judge: it prefers whichever response mentions 42, wherever it is shown.
  server.replyAlways((req) => {
    const user = String((req.body as { messages: Array<{ content: string }> }).messages[0].content);
    const r1 = user.indexOf("42") < user.indexOf("Response 2") ? "FIRST" : "SECOND";
    return { text: `Reasoning: one answer is right.\nVerdict: ${r1}` };
  });
  const result = await judgePair(
    { question: "What is 6 times 7?", answerA: "It is 42.", answerB: "It is 48." },
    { baseUrl: server.url, apiKey: server.apiKey },
  );
  expect(result.winner).toBe("A");
  expect(result.consistent).toBe(true);
  expect(server.requests).toHaveLength(2);
});

it("measures accuracy against human labels", () => {
  const result = agreement(["A", "B", "tie", "A"], ["A", "B", "A", "A"]);
  expect(result.n).toBe(4);
  expect(result.accuracy).toBe(0.75);
});
