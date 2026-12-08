// Signs in to Blaze AI the way any MCP client does: OAuth 2.1 with PKCE,
// a client registered dynamically, and the code caught on a loopback port.
import { createHash, randomBytes } from "node:crypto";
import { createServer } from "node:http";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { dirname, join } from "node:path";

export const baseUrl = () => (process.env.BLAZE_URL || "https://dfy.blaze.ai").replace(/\/$/, "");
export const resource = () => `${baseUrl()}/mcp`;

const credentialsPath = () =>
  process.env.BLAZE_CREDENTIALS || join(process.env.XDG_CONFIG_HOME || join(homedir(), ".config"), "blaze", "credentials.json");

// The saved sign-in for this server, or null when there is none.
export async function loadCredentials() {
  try {
    const saved = JSON.parse(await readFile(credentialsPath(), "utf8"));
    return saved.base === baseUrl() ? saved : null;
  } catch {
    return null;
  }
}

async function saveCredentials(credentials) {
  await mkdir(dirname(credentialsPath()), { recursive: true, mode: 0o700 });
  await writeFile(credentialsPath(), JSON.stringify(credentials, null, 2), { mode: 0o600 });
}

export const forget = () => rm(credentialsPath(), { force: true });

async function json(response) {
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error_description || body.error || `Blaze answered ${response.status}`);
  return body;
}

const metadata = async () => json(await fetch(`${baseUrl()}/.well-known/oauth-authorization-server`));

const base64url = (buffer) => buffer.toString("base64url");

function tokenRecord(tokens, clientId) {
  return {
    base: baseUrl(),
    client_id: clientId,
    access_token: tokens.access_token,
    refresh_token: tokens.refresh_token,
    expires_at: Date.now() + (tokens.expires_in ?? 3600) * 1000
  };
}

// Waits on a loopback port for the browser to come back with the code.
// `open` is given the address to send the person to.
export async function login({ open }) {
  const server = await metadata();
  const verifier = base64url(randomBytes(32));
  const state = base64url(randomBytes(16));

  const listener = createServer();
  await new Promise((resolve) => listener.listen(0, "127.0.0.1", resolve));
  const redirectUri = `http://127.0.0.1:${listener.address().port}/callback`;

  try {
    const client = await json(await fetch(server.registration_endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ client_name: "Blaze CLI", redirect_uris: [redirectUri], token_endpoint_auth_method: "none" })
    }));

    const authorize = new URL(server.authorization_endpoint);
    authorize.search = new URLSearchParams({
      response_type: "code",
      client_id: client.client_id,
      redirect_uri: redirectUri,
      code_challenge: base64url(createHash("sha256").update(verifier).digest()),
      code_challenge_method: "S256",
      scope: "mcp:read mcp:write",
      resource: resource(),
      state
    });

    const code = await new Promise((resolve, reject) => {
      listener.on("request", (request, response) => {
        const params = new URL(request.url, redirectUri).searchParams;
        if (new URL(request.url, redirectUri).pathname !== "/callback") return response.writeHead(404).end();

        const error = params.get("error") || (params.get("state") !== state && "state_mismatch");
        response.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
        response.end(error ? "Blaze didn't sign you in. You can close this tab." : "You're signed in to Blaze. You can close this tab.");
        if (error) reject(new Error(`Sign-in didn't finish: ${error}`));
        else resolve(params.get("code"));
      });
      open(authorize.toString());
    });

    const tokens = await json(await fetch(server.token_endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code,
        redirect_uri: redirectUri,
        client_id: client.client_id,
        code_verifier: verifier,
        resource: resource()
      })
    }));
    const credentials = tokenRecord(tokens, client.client_id);
    await saveCredentials(credentials);
    return credentials;
  } finally {
    listener.close();
  }
}

// A fresh access token, refreshed when the saved one has expired or is about to.
export async function accessToken() {
  const credentials = await loadCredentials();
  if (!credentials) throw new Error("Not signed in. Run: blaze login");
  if (credentials.expires_at > Date.now() + 60_000) return credentials.access_token;

  const server = await metadata();
  const tokens = await json(await fetch(server.token_endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: credentials.refresh_token,
      client_id: credentials.client_id,
      resource: resource()
    })
  })).catch(() => {
    throw new Error("Your Blaze sign-in has ended. Run: blaze login");
  });
  const refreshed = tokenRecord({ refresh_token: credentials.refresh_token, ...tokens }, credentials.client_id);
  await saveCredentials(refreshed);
  return refreshed.access_token;
}
