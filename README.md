# Blaze AI for AI assistants

Just launched? Blaze AI writes your first posts in your brand and schedules them to Instagram, Facebook, LinkedIn, X, Threads, Bluesky and your Google listing. This repository connects Blaze to the assistant you already use.

It holds:

- `plugins/blaze/`: the Claude Code plugin. Its skill, `skills/blaze-marketing/SKILL.md`, tells an assistant how to plan, draft and schedule launch posts with Blaze
- the remote MCP server, `https://dfy.blaze.ai/mcp`, set up for each assistant below
- `cli/`: `blaze`, a small command-line tool that signs in the same way and calls the same tools
- `server.json`: the entry in the [official MCP Registry](https://registry.modelcontextprotocol.io) (`ai.blaze.dfy/blaze`)

There's no API key. The first time your assistant calls Blaze, you sign in to Blaze in your browser and approve it. The Free plan is free forever. [Sign up](https://dfy.blaze.ai/signup?utm_source=github&utm_medium=readme&utm_campaign=blaze-skill).

## Install

### Claude Code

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

### Claude and ChatGPT

Add **Blaze AI** from the [Claude connector directory](https://claude.ai/directory) or the [ChatGPT app directory](https://chatgpt.com/plugins/plugin_asdk_app_6b10b824a7088191b10cf9e6003aae16).

### Gemini CLI

```bash
gemini extensions install https://github.com/almanaclabs/blaze-skill
```

### Cursor

[Add Blaze to Cursor](cursor://anysphere.cursor-deeplink/mcp/install?name=blaze&config=eyJ1cmwiOiJodHRwczovL2RmeS5ibGF6ZS5haS9tY3AifQ==), or put this in `~/.cursor/mcp.json`:

```json
{ "mcpServers": { "blaze": { "url": "https://dfy.blaze.ai/mcp" } } }
```

### VS Code with GitHub Copilot

[Add Blaze to VS Code](vscode:mcp/install?%7B%22name%22%3A%22blaze%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A//dfy.blaze.ai/mcp%22%7D), or put this in `.vscode/mcp.json`:

```json
{ "servers": { "blaze": { "type": "http", "url": "https://dfy.blaze.ai/mcp" } } }
```

### OpenAI Codex

```bash
codex mcp add blaze --url https://dfy.blaze.ai/mcp
```

```bash
codex mcp login blaze
```

### Windsurf

In `~/.codeium/windsurf/mcp_config.json`:

```json
{ "mcpServers": { "blaze": { "serverUrl": "https://dfy.blaze.ai/mcp" } } }
```

### Terminal

```bash
npx blaze-ai-cli login
```

Then `blaze draft x "We just launched"`, `blaze posts` or `blaze results`. `blaze` alone lists every command.

### Cline, Goose and others

Point the assistant at [llms-install.md](llms-install.md). Any client that speaks Streamable HTTP MCP with OAuth works with the server URL alone.

## Try it

- "I just launched Pocket Pantry, a meal-prep app for busy parents. Read my business in Blaze and plan my first two weeks of posts as drafts."
- "Write a launch post for Instagram and a shorter one for X. Keep them as drafts so I can read them."
- "Schedule the launch post for tomorrow at 9am on my Instagram account."
- "It's been a week since we launched. How did my posts do, and what should I post next?"

Nothing goes out without your OK: a post stays a draft until you approve it.

## Support

support@blaze.ai · [Privacy policy](https://www.blaze.ai/privacy-policy) · [Terms](https://www.blaze.ai/terms)
