import test from "node:test";
import assert from "node:assert/strict";
import { createApp, ROUTE } from "../src/app.js";
import { buildContents, SYSTEM_INSTRUCTION } from "../src/prompt.js";
import { post } from "./helpers.js";

const valid = { customerName: "Rahul", complaint: "I received a damaged product.", tone: "professional" };

test("200 returns only the response string", async () => {
  const res = await post(createApp(async () => "  Dear Rahul  "), ROUTE, valid);
  assert.equal(res.status, 200);
  assert.deepEqual(res.body, { response: "Dear Rahul" });
});

test("400 for invalid input, without calling the model", async () => {
  let calls = 0;
  const app = createApp(async () => (calls++, "x"));
  const bad = [
    { ...valid, complaint: "   " },
    { ...valid, customerName: 5 },
    { ...valid, tone: "angry" },
    {},
    [],
    "{not json",
  ];
  for (const body of bad) {
    const res = await post(app, ROUTE, body);
    assert.equal(res.status, 400, JSON.stringify(body));
    assert.equal(typeof res.body.error, "string");
  }
  assert.equal(calls, 0);
});

test("502 for upstream failure or empty answer", async () => {
  const failing = createApp(async () => { throw new Error("boom"); });
  assert.equal((await post(failing, ROUTE, valid)).status, 502);
  assert.equal((await post(createApp(async () => " "), ROUTE, valid)).status, 502);
});

test("prompt includes policies and the tone", () => {
  assert.match(SYSTEM_INSTRUCTION, /seven days of delivery/);
  assert.match(SYSTEM_INSTRUCTION, /only before shipment/);
  assert.match(buildContents(valid), /professional/);
});
