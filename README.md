# Blaze AI for AI assistants

Just launched? Blaze AI writes your first posts in your brand and schedules them to Instagram, Facebook, LinkedIn, X, Threads, Bluesky and your Google listing. This repository connects Blaze to the assistant you already use.

![Claude Code writes an X post in the brand's voice with Blaze and saves it as a draft](assets/demo.gif)

It holds:

- `plugins/blaze/`: the Claude Code plugin. Its skills, in `skills/`, tell an assistant how to do each job with Blaze:
  - `blaze-marketing`: plan, draft and schedule launch posts
  - `blaze-weekly-review`: how the posts did, and next week's drafts
  - `blaze-social-replies`: answers to comments on your posts, ready for you to post
  - `blaze-brand-kit`: the voice, offers, photos and rules every post is written from
  - `blaze-social-profiles`: handles and profile words for each platform
  - `blaze-google-search`: how your site does on Google, and what to change
  - `blaze-import-posts`: bring your posts over from Typefully or a spreadsheet
- the remote MCP server, `https://dfy.blaze.ai/mcp`, set up for each assistant below
- `cli/`: `blaze`, a small command-line tool that signs in the same way and calls the same tools
- the server is listed in the [official MCP Registry](https://registry.modelcontextprotocol.io/v0/servers?search=ai.blaze.dfy) as `ai.blaze.dfy/blaze`

[What each tool does, and what data goes to Blaze](plugins/blaze/README.md#what-the-tools-do).

There's no API key. The first time your assistant calls Blaze, you sign in to Blaze in your browser and approve it. The Free plan is free forever. [Sign up](https://dfy.blaze.ai/signup?utm_source=github&utm_medium=readme&utm_campaign=blaze-skill).

## Install

Each assistant below says how far its steps have been checked. **Tested** means we ran the steps against Blaze on the date shown and reached Blaze's sign-in. **From docs** means the steps follow the product's own MCP docs (linked) and haven't been run against Blaze yet. Tell us at support@blaze.ai if one doesn't work for you.

### Claude Code

Tested Dec 8, 2026 with Claude Code 2.1.289: `claude mcp add` connects and shows the server as needing sign-in. The plugin passes `claude plugin validate`.

```bash
claude plugin marketplace add almanaclabs/blaze-skill
```

```bash
claude plugin install blaze@blaze
```

That adds the skill and the MCP server. For the server alone:

```bash
claude mcp add --transport http blaze https://dfy.blaze.ai/mcp
```

Then run `/mcp`, pick `blaze` and sign in.

### Claude and ChatGPT

Listed in each directory. Add **Blaze AI** from the [Claude connector directory](https://claude.ai/directory) or the [ChatGPT app directory](https://chatgpt.com/plugins/plugin_asdk_app_6b10b824a7088191b10cf9e6003aae16).

### OpenAI Codex

Tested Dec 8, 2026 with Codex CLI 0.171: `codex mcp add` registers with Blaze and opens Blaze's sign-in page.

```bash
codex mcp add blaze --url https://dfy.blaze.ai/mcp
```

If the sign-in page doesn't open, or your sign-in expires:

```bash
codex mcp login blaze
```

The same server in `~/.codex/config.toml`:

```toml
[mcp_servers.blaze]
url = "https://dfy.blaze.ai/mcp"
```

### Cursor

From [Cursor's MCP docs](https://cursor.com/docs/context/mcp). **Sign-in doesn't work yet.** When Cursor registers with Blaze it asks for three return addresses, one of them `cursor://`, and Blaze refuses that one, so Cursor stops before the sign-in page. Until Blaze accepts it, use another assistant on this page.

[Add Blaze to Cursor](cursor://anysphere.cursor-deeplink/mcp/install?name=blaze&config=eyJ1cmwiOiJodHRwczovL2RmeS5ibGF6ZS5haS9tY3AifQ==), or put this in `~/.cursor/mcp.json`:

```json
{ "mcpServers": { "blaze": { "url": "https://dfy.blaze.ai/mcp" } } }
```

### VS Code with GitHub Copilot

From [VS Code's MCP docs](https://code.visualstudio.com/docs/copilot/customization/mcp-servers). VS Code registers with Blaze itself, then opens Blaze's sign-in when you start the server.

[Add Blaze to VS Code](vscode:mcp/install?%7B%22name%22%3A%22blaze%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A//dfy.blaze.ai/mcp%22%7D), or put this in `.vscode/mcp.json` (for every project, run **MCP: Open User Configuration** instead):

```json
{ "servers": { "blaze": { "type": "http", "url": "https://dfy.blaze.ai/mcp" } } }
```

### Gemini CLI

From [Gemini CLI's MCP docs](https://github.com/google-gemini/gemini-cli/blob/main/docs/tools/mcp-server.md). Gemini CLI finds Blaze's sign-in and registers itself. It needs a browser on the same machine.

```bash
gemini extensions install https://github.com/almanaclabs/blaze-skill
```

That adds the skill and the server. For the server alone:

```bash
gemini mcp add --transport http blaze https://dfy.blaze.ai/mcp
```

If Gemini doesn't open the sign-in page, run `/mcp auth blaze`.

### Windsurf

From [Windsurf's MCP docs](https://docs.devin.ai/windsurf/plugins/cascade/mcp). Windsurf supports sign-in for remote servers; its docs don't say whether it registers itself, which Blaze needs. In Cascade, open the MCP menu and choose **Add Server**, or put this in `~/.codeium/windsurf/mcp_config.json`:

```json
{ "mcpServers": { "blaze": { "serverUrl": "https://dfy.blaze.ai/mcp" } } }
```

### Zed

From [Zed's MCP docs](https://zed.dev/docs/ai/mcp). Open **Settings**, then **AI**, **MCP Servers**, **Add Server**, **Add Remote Server**, or add this to Zed's `settings.json`:

```json
{ "context_servers": { "blaze": { "url": "https://dfy.blaze.ai/mcp" } } }
```

Zed asks you to sign in to Blaze when the server starts.

### Kiro

From [Kiro's MCP docs](https://kiro.dev/docs/mcp/). [Add Blaze to Kiro](https://kiro.dev/launch/mcp/add?name=blaze&config=%7B%22url%22%3A%22https%3A%2F%2Fdfy.blaze.ai%2Fmcp%22%7D), or put this in `~/.kiro/settings/mcp.json`:

```json
{ "mcpServers": { "blaze": { "url": "https://dfy.blaze.ai/mcp" } } }
```

### OpenCode

From [OpenCode's MCP docs](https://opencode.ai/docs/mcp-servers/). Add this to `opencode.json`, then run `opencode mcp auth blaze` to sign in:

```json
{ "mcp": { "blaze": { "type": "remote", "url": "https://dfy.blaze.ai/mcp" } } }
```

### JetBrains AI Assistant and Junie

From [JetBrains' MCP docs](https://www.jetbrains.com/help/ai-assistant/mcp.html). In **Settings**, open **Tools**, **AI Assistant**, **Model Context Protocol (MCP)**, click **Add**, choose HTTP and paste:

```json
{ "mcpServers": { "blaze": { "url": "https://dfy.blaze.ai/mcp" } } }
```

AI Assistant's docs don't mention sign-in for remote servers. If it doesn't show Blaze's sign-in, paste this instead, which signs in through your browser (needs Node.js):

```json
{ "mcpServers": { "blaze": { "command": "npx", "args": ["-y", "mcp-remote", "https://dfy.blaze.ai/mcp"] } } }
```

Junie, JetBrains' coding agent, reads the first snippet from `~/.junie/mcp/mcp.json`. Sign in with `/mcp`, then **Authorize** ([Junie's MCP docs](https://junie.jetbrains.com/docs/junie-cli-mcp-configuration.html)).

### Amp

From [Amp's MCP docs](https://ampcode.com/docs/customize/mcp). Amp registers itself and opens Blaze's sign-in the next time it starts.

```bash
amp mcp add blaze https://dfy.blaze.ai/mcp
```

### Warp

From [Warp's MCP docs](https://docs.warp.dev/agent-platform/capabilities/mcp). Open **Settings**, then **Agents**, **MCP servers**, click **+ Add** and paste:

```json
{ "blaze": { "url": "https://dfy.blaze.ai/mcp" } }
```

Warp opens Blaze's sign-in in your browser when the server starts.

### Terminal

Not yet run against Blaze; its tests run against a stand-in server.

```bash
npm install -g blaze-ai-cli
```

```bash
blaze login
```

Then `blaze draft x "We just launched"`, `blaze posts` or `blaze results`. `blaze` alone lists every command. To try it without installing, put `npx blaze-ai-cli` in place of `blaze`.

### Cline

Partly tested Dec 8, 2026 with the Cline CLI 3.0.76. Told to use only [llms-install.md](llms-install.md), Cline wrote this to its MCP settings (`~/.cline/data/settings/mcp_settings.json`):

```json
{ "mcpServers": { "blaze": { "type": "streamableHttp", "url": "https://dfy.blaze.ai/mcp" } } }
```

Cline's own sign-in to Blaze hasn't been reached yet: the CLI's one-shot runs didn't connect to the server. In the VS Code extension, open **MCP Servers**, then **Remote Servers**, and add `https://dfy.blaze.ai/mcp` with Streamable HTTP.

### Goose and others

From each product's docs. Point the assistant at [llms-install.md](llms-install.md). Any client that speaks Streamable HTTP MCP, registers itself and signs in through the browser works with the server URL alone.

## Try it

- "I just launched Pocket Pantry, a meal-prep app for busy parents. Read my business in Blaze and plan my first two weeks of posts as drafts."
- "Write a launch post for Instagram and a shorter one for X. Keep them as drafts so I can read them."
- "Schedule the launch post for tomorrow at 9am on my Instagram account."
- "It's been a week since we launched. How did my posts do, and what should I post next?"

Nothing goes out without your OK: a post stays a draft until you approve it.

## Support

support@blaze.ai · [Privacy policy](https://www.blaze.ai/privacy-policy) · [Terms](https://www.blaze.ai/terms)
