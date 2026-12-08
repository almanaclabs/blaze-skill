import { strict as assert } from "node:assert";
import { execFile } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { promisify } from "node:util";
import { afterEach, test } from "node:test";
import { login } from "../src/auth.js";
import { browser, fakeBlaze, useFake } from "./helpers.js";

const exec = promisify(execFile);
const cli = (...args) => exec(process.execPath, [new URL("../bin/blaze.js", import.meta.url).pathname, ...args], { env: process.env });

let blaze;
afterEach(() => blaze.close());

async function signedIn() {
  blaze = await fakeBlaze();
  useFake(blaze);
  await login({ open: browser });
}

test("draft makes a draft, one part per text, in the workspace named", async () => {
  await signedIn();

  const { stdout } = await cli("draft", "x", "We launched", "Here's why", "--workspace", "pocket-pantry");

  assert.equal(stdout.trim(), "called create_post");
  const { authorization, call } = blaze.seen.mcp.at(-1);
  assert.equal(authorization, "Bearer token-1");
  assert.deepEqual(call.params, {
    name: "create_post",
    arguments: { platform: "x", parts: ["We launched", "Here's why"], workspace_slug: "pocket-pantry" }
  });
});

test("a draft never asks to publish", async () => {
  await signedIn();
  await cli("draft", "x", "We launched");

  const { arguments: args } = blaze.seen.mcp.at(-1).call.params;
  assert.equal(args.publish, undefined);
  assert.equal(args.member_approved, undefined);
});

test("a tool's refusal exits with an error", async () => {
  await signedIn();

  await assert.rejects(cli("call", "refuse"), (error) => error.code === 1 && error.stdout.includes("called refuse"));
});

test("an ended sign-in says to sign in again", async () => {
  await signedIn();
  const saved = JSON.parse(readFileSync(process.env.BLAZE_CREDENTIALS));
  writeFileSync(process.env.BLAZE_CREDENTIALS, JSON.stringify({ ...saved, access_token: "revoked" }));

  await assert.rejects(cli("posts"), (error) => error.code === 1 && error.stderr.includes("blaze login"));
});

test("tools lists every tool by name", async () => {
  await signedIn();

  const { stdout } = await cli("tools");
  assert.equal(stdout.trim(), "get_workspace\tRead the business");
});

test("draft puts --image ids on the first part, for Instagram", async () => {
  await signedIn();
  await cli("draft", "instagram", "We launched", "--image", "12", "--image", "13");

  assert.deepEqual(blaze.seen.mcp.at(-1).call.params.arguments.parts, [{ text: "We launched", image_ids: [12, 13] }]);
});
