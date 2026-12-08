# Installing Blaze AI in an AI assistant

These steps are for an AI assistant (Cline, Goose, Codex, Cursor and others) setting up Blaze AI for its user.

Blaze AI is a remote MCP server. There is nothing to download, build or run, and no API key.

- **Server URL:** `https://dfy.blaze.ai/mcp`
- **Transport:** Streamable HTTP. Set it explicitly where the client asks: some default to the older SSE transport, which Blaze doesn't serve.
- **Auth:** OAuth 2.1 with PKCE and dynamic client registration. The client registers itself. The user signs in to Blaze in their browser the first time a tool is called, and approves the connection. Leave client ID and secret empty.

## Generic MCP settings file

```json
{
  "mcpServers": {
    "blaze": {
      "type": "streamableHttp",
      "url": "https://dfy.blaze.ai/mcp"
    }
  }
}
```

Use the transport name your client expects (`streamableHttp`, `http` or `streamable-http`).

## Check it worked

Call `get_workspace`. It returns the user's business and connected accounts. If the user has no Blaze account yet, the browser sign-in offers to create one: the Free plan is free forever.

## Then

Read `plugins/blaze/skills/blaze-marketing/SKILL.md` in this repository: it says how to plan, draft and schedule posts with Blaze, and that nothing is published without the user's OK.
