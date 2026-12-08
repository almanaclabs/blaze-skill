import { strict as assert } from "node:assert";
import { statSync } from "node:fs";
import { afterEach, test } from "node:test";
import { accessToken, forget, loadCredentials, login } from "../src/auth.js";
import { browser, fakeBlaze, useFake } from "./helpers.js";

let blaze;
afterEach(() => blaze.close());

test("login registers a loopback client, proves PKCE and saves the tokens privately", async () => {
  blaze = await fakeBlaze();
  useFake(blaze);

  await login({ open: browser });

  const [registration] = blaze.seen.registrations;
  assert.match(registration.redirect_uris[0], /^http:\/\/127\.0\.0\.1:\d+\/callback$/);
  assert.equal(blaze.seen.authorize.code_challenge_method, "S256");
  assert.equal(blaze.seen.authorize.resource, `${blaze.base}/mcp`);
  assert.equal(blaze.seen.tokenRequests[0].resource, `${blaze.base}/mcp`);
  assert.equal(blaze.seen.tokenRequests[0].client_secret, undefined);

  const saved = await loadCredentials();
  assert.equal(saved.access_token, "token-1");
  assert.equal(statSync(process.env.BLAZE_CREDENTIALS).mode & 0o777, 0o600);
});

test("an expired token is refreshed before it is used", async () => {
  blaze = await fakeBlaze({ expiresIn: 0 });
  useFake(blaze);
  await login({ open: browser });

  assert.equal(await accessToken(), "token-2");
  assert.equal(blaze.seen.tokenRequests.at(-1).grant_type, "refresh_token");
  assert.equal(blaze.seen.tokenRequests.at(-1).refresh_token, "refresh-1");
});

test("with no sign-in it says how to sign in", async () => {
  blaze = await fakeBlaze();
  useFake(blaze);
  await forget();

  await assert.rejects(accessToken(), /blaze login/);
});

test("a sign-in saved for another server isn't used", async () => {
  blaze = await fakeBlaze();
  useFake(blaze);
  await login({ open: browser });

  process.env.BLAZE_URL = "https://other.example";
  assert.equal(await loadCredentials(), null);
});

test("commands refreshing at the same time spend each refresh token once", async () => {
  blaze = await fakeBlaze({ expiresIn: 0 });
  useFake(blaze);
  await login({ open: browser });

  const tokens = await Promise.all([accessToken(), accessToken(), accessToken()]);

  assert.equal(tokens.length, 3);
  const refreshes = blaze.seen.tokenRequests.filter((request) => request.grant_type === "refresh_token");
  assert.equal(new Set(refreshes.map((request) => request.refresh_token)).size, refreshes.length);
});
