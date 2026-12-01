import test from "node:test";
import assert from "node:assert/strict";
import { AIMessage, ToolMessage } from "@langchain/core/messages";
import { createApp, ROUTE } from "../src/app.js";
import { createHelpdeskService } from "../src/service.js";
import { findInformation, getUniversityInformation } from "../src/tools.js";
import { post } from "./helpers.js";

const agentReturning = (...messages) => createHelpdeskService({ invoke: async () => ({ messages }) });

test("lookup normalises topics and reports unknown ones", () => {
  assert.match(findInformation("  Library ").information, /8 AM to 10 PM/);
  assert.equal(findInformation("hostel wifi").found, false);
});

test("tool validates its input", async () => {
  assert.match(await getUniversityInformation.invoke({ topic: "fees" }), /December 5/);
  await assert.rejects(getUniversityInformation.invoke({ topic: 42 }));
});

test("200 returns only the final AI text", async () => {
  const app = createApp(agentReturning(new AIMessage("Yes, until 10 PM.")));
  const res = await post(app, ROUTE, { prompt: "Library at 9 PM?" });
  assert.equal(res.status, 200);
  assert.deepEqual(res.body, { response: "Yes, until 10 PM." });
});

test("400 for a blank or missing prompt", async () => {
  const app = createApp(async () => assert.fail("must not be called"));
  for (const body of [{}, { prompt: " " }, { prompt: 3 }]) {
    assert.equal((await post(app, ROUTE, body)).status, 400);
  }
});

test("502 when the run ends without a final answer", async () => {
  const toolOnly = new ToolMessage({ content: "raw", tool_call_id: "1" });
  for (const service of [agentReturning(toolOnly), agentReturning(new AIMessage(""))]) {
    assert.equal((await post(createApp(service), ROUTE, { prompt: "hi" })).status, 502);
  }
});
