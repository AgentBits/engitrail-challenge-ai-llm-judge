import { afterEach, beforeEach, expect, it } from "vitest";
import { callModel, ModelError } from "../src/model";
import { startFakeModelServer, type FakeModelServer } from "./support/fake-model-server";

let server: FakeModelServer;
beforeEach(async () => {
  server = await startFakeModelServer();
});
afterEach(async () => {
  await server.close();
});

it("callModel sends the system prompt and returns the reply's text", async () => {
  server.reply({ text: "Verdict: TIE" });
  const text = await callModel(
    { system: "You are a judge.", user: "Which is better?", temperature: 0 },
    { baseUrl: server.url, apiKey: server.apiKey },
  );
  expect(text).toBe("Verdict: TIE");
  const body = server.requests[0].body as Record<string, unknown>;
  expect(body.system).toBe("You are a judge.");
  expect(body.temperature).toBe(0);
});

it("callModel turns an error answer into a ModelError with the status", async () => {
  server.reply({ status: 503 });
  const err = await callModel(
    { system: "s", user: "u" },
    { baseUrl: server.url, apiKey: server.apiKey },
  ).catch((e: unknown) => e);
  expect(err).toBeInstanceOf(ModelError);
  expect((err as ModelError).status).toBe(503);
});
