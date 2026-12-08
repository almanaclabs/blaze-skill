import { createHash } from "node:crypto";
import { createServer } from "node:http";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// A stand-in for Blaze AI's OAuth server and MCP endpoint, recording what it was sent.
export async function fakeBlaze({ expiresIn = 3600 } = {}) {
  const seen = { registrations: [], tokenRequests: [], mcp: [], challenge: null };
  let issued = 0;
  const spent = new Set();

  const server = createServer(async (request, response) => {
    const url = new URL(request.url, "http://127.0.0.1");
    let body = "";
    for await (const chunk of request) body += chunk;
    const send = (status, value, headers = {}) => {
      response.writeHead(status, { "Content-Type": "application/json", ...headers });
      response.end(JSON.stringify(value));
    };

    switch (url.pathname) {
      case "/.well-known/oauth-authorization-server":
        return send(200, {
          authorization_endpoint: `${base}/oauth/authorize`,
          token_endpoint: `${base}/oauth/token`,
          registration_endpoint: `${base}/oauth/register`
        });
      case "/oauth/register":
        seen.registrations.push(JSON.parse(body));
        return send(201, { client_id: "client-1" });
      case "/oauth/authorize": {
        seen.authorize = Object.fromEntries(url.searchParams);
        seen.challenge = url.searchParams.get("code_challenge");
        const back = new URL(url.searchParams.get("redirect_uri"));
        back.search = new URLSearchParams({ code: "code-1", state: url.searchParams.get("state") });
        response.writeHead(302, { Location: back.toString() });
        return response.end();
      }
      case "/oauth/token": {
        const params = Object.fromEntries(new URLSearchParams(body));
        seen.tokenRequests.push(params);
        if (params.grant_type === "refresh_token") {
          // Blaze rotates refresh tokens: each one works once.
          if (spent.has(params.refresh_token)) return send(400, { error: "invalid_grant" });
          spent.add(params.refresh_token);
          await new Promise((resolve) => setTimeout(resolve, 50));
        }
        if (params.grant_type === "authorization_code") {
          const challenge = createHash("sha256").update(params.code_verifier).digest("base64url");
          if (challenge !== seen.challenge) return send(400, { error: "invalid_grant" });
        }
        issued += 1;
        return send(200, { access_token: `token-${issued}`, refresh_token: `refresh-${issued}`, expires_in: expiresIn });
      }
      case "/mcp": {
        const call = JSON.parse(body);
        seen.mcp.push({ authorization: request.headers.authorization, call });
        if (request.headers.authorization === "Bearer revoked") return send(401, {});
        const result = call.method === "tools/list"
          ? { tools: [{ name: "get_workspace", title: "Read the business" }] }
          : { content: [{ type: "text", text: `called ${call.params.name}` }], isError: call.params.name === "refuse" };
        return send(200, { jsonrpc: "2.0", id: call.id, result });
      }
      default:
        return send(404, {});
    }
  });

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  return { base, seen, close: () => server.close() };
}

export function useFake(blaze) {
  process.env.BLAZE_URL = blaze.base;
  process.env.BLAZE_CREDENTIALS = join(mkdtempSync(join(tmpdir(), "blaze-cli-")), "credentials.json");
}

// Follows the sign-in the way a browser would.
export const browser = (url) => {
  fetch(url);
};
