#!/usr/bin/env node
import { spawn } from "node:child_process";
import { parseArgs } from "node:util";
import { forget, login } from "../src/auth.js";
import { callTool, listTools } from "../src/mcp.js";

const HELP = `Blaze AI from your terminal.

  blaze login                        Sign in to Blaze in your browser
  blaze logout                       Forget this computer's sign-in
  blaze workspace                    Your business and connected accounts
  blaze draft <platform> <text>...   Make a draft (x, threads, bluesky, facebook,
                                     instagram, linkedin, google_business);
                                     several texts make a thread; --image <id>
                                     (repeatable) adds Blaze image ids to the
                                     first part, which Instagram needs
  blaze posts                        Your drafts, scheduled and published posts
  blaze results                      Followers, views and how each post did
  blaze tools                        Every tool Blaze offers you
  blaze call <tool> [json]           Call any tool with JSON arguments

  --workspace <slug>                 Which workspace, if you have several

Nothing publishes from here without a tool call that says you approved it.
Free plan, free forever: https://dfy.blaze.ai/signup?utm_source=cli&utm_medium=cli&utm_campaign=blaze-cli`;

function openBrowser(url) {
  console.log(`Opening your browser to sign in. If it doesn't open, go to:\n${url}\n`);
  const command = { darwin: "open", win32: "explorer" }[process.platform] || "xdg-open";
  spawn(command, [url], { stdio: "ignore", detached: true }).on("error", () => {}).unref();
}

async function run(tool, args, workspace) {
  const { text, isError } = await callTool(tool, workspace ? { ...args, workspace_slug: workspace } : args);
  console.log(text);
  if (isError) process.exitCode = 1;
}

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { workspace: { type: "string" }, image: { type: "string", multiple: true }, help: { type: "boolean", short: "h" } }
});
const [command, ...rest] = positionals;

try {
  switch (values.help ? "help" : command) {
    case "login":
      await login({ open: openBrowser });
      console.log("Signed in to Blaze.");
      break;
    case "logout":
      await forget();
      console.log("Signed out on this computer.");
      break;
    case "workspace":
      await run("get_workspace", {}, values.workspace);
      break;
    case "draft": {
      const [platform, ...texts] = rest;
      if (!platform || texts.length === 0) throw new Error("Usage: blaze draft <platform> <text>...");
      const parts = values.image
        ? [{ text: texts[0], image_ids: values.image.map(Number) }, ...texts.slice(1)]
        : texts;
      await run("create_post", { platform, parts }, values.workspace);
      break;
    }
    case "posts":
      await run("list_posts", {}, values.workspace);
      break;
    case "results":
      await run("get_performance", {}, values.workspace);
      break;
    case "tools":
      for (const tool of await listTools()) console.log(`${tool.name}\t${tool.title || tool.description || ""}`);
      break;
    case "call": {
      const [tool, json = "{}"] = rest;
      if (!tool) throw new Error("Usage: blaze call <tool> [json]");
      await run(tool, JSON.parse(json), values.workspace);
      break;
    }
    default:
      console.log(HELP);
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
