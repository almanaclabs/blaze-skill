// Calls Blaze AI's MCP server. It is stateless, so each call is one
// JSON-RPC request with the access token.
import { accessToken, resource } from "./auth.js";

let nextId = 1;

export async function request(method, params = {}) {
  const response = await fetch(resource(), {
    method: "POST",
    headers: {
      Authorization: `Bearer ${await accessToken()}`,
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream"
    },
    body: JSON.stringify({ jsonrpc: "2.0", id: nextId++, method, params })
  });
  if (response.status === 401) throw new Error("Your Blaze sign-in has ended. Run: blaze login");
  if (!response.ok) throw new Error(`Blaze answered ${response.status}`);

  const body = await response.json();
  if (body.error) throw new Error(body.error.message);
  return body.result;
}

// The tool's answer as text. A tool that refuses still answers, flagged isError.
export async function callTool(name, args) {
  const result = await request("tools/call", { name, arguments: args });
  const text = (result.content || []).filter((part) => part.type === "text").map((part) => part.text).join("\n");
  return { text, isError: Boolean(result.isError) };
}

export async function listTools() {
  return (await request("tools/list")).tools;
}
