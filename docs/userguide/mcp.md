---
title: MCP
---

Context Gateway serves the Model Context Protocol over Streamable HTTP at `/mcp`. The server is stateless and answers with JSON.

## Connect a client

Add the server to your MCP client's configuration:

```json
{
  "mcpServers": {
    "context-gateway": {
      "type": "http",
      "url": "http://localhost:8080/mcp",
      "headers": { "Authorization": "Bearer <your token>" }
    }
  }
}
```

The exact file format depends on the client. Get a token on the console's **Connect** page, which builds this setup for MCP, Claude Code, Cursor and VS Code with the key filled in, or as described in [Tokens](../administrator/tokens.md). A desktop assistant that supports sign-in, such as Claude, needs no token: give it the `/mcp` address and the person signs in (below).

## Authorization

A request to `/mcp` without a valid bearer token gets HTTP `401` with a `WWW-Authenticate: Bearer resource_metadata=...` challenge. The metadata (RFC 9728) at `/.well-known/oauth-protected-resource/mcp` names the gateway as the authorization server, so an MCP client can register itself, send the person to a consent screen and receive tokens without a pasted header. An app that asks for no scope gets `cx:search` only. The challenge names the gateway's public `https` address, and the app then appears on the console's Apps page and in the person's My apps. Behind a proxy, set `identity.resource` to the public URL. Every tool call authenticates again.

## Tools

| Tool | Arguments | Kind |
|---|---|---|
| `capabilities` | none | read |
| `list_spaces` | none | read |
| `ask` | `question`, `spaces`, `top_k` (1 to 10, default 5) | read |
| `search` | `query`, `spaces`, `top_k`, `token_budget`, `filters`, `mode` | read |
| `fetch_document` | `document_id`, `section`, `token_budget` | read |
| `get_related` | `chunk_id`, `top_k` | read |
| `graph` | `spaces` | read |
| `list_tables` | none | read |
| `query_table` | `sql`, `max_rows` | read |
| `ingest` | `space_id`, `document_id`, `content`, `title`, `content_type`, `acl`, `metadata` | write |
| `delete_document` | `document_id` | destructive |
| `remember` | `messages` | write |
| `recall` | `query`, `top_k` | read |
| `forget` | `memory_id` | destructive |
| `list_skills` | `cursor`, `limit` | read |
| `search_skills` | `query`, `top_k` | read |
| `get_skill` | `name`, `version` | read |
| `read_skill_file` | `name`, `path`, `version` | read |
| `sync_skills` | `names` | read |
| `recommend_skills` | `task`, `top_k` | read, Ultimate plan |
| `discover` | `query`, `top_k` | read, intelligence |
| `recommend` | `task`, `kind` (`agent`, `tool`, `space` or `source`) | read, intelligence |
| `check_evidence` | `question`, `document_ids` | read, intelligence |
| `assess_risk` | `text` | read, intelligence |
| `expand_query` | `query` | read, intelligence |
| `next_step` | `task`, `done` | read, intelligence |
| `check_action` | `tool_name`, `arguments` | read, intelligence |
| `test_source` | `source` | admin, read |
| `create_space` | `space_id`, `name`, `read`, `write`, `description`, `sources` | admin, write |
| `connect_source` | `space_id`, `source` | admin, write |
| `update_source` | `space_id`, `name`, `changes` | admin, write |
| `disconnect_source` | `space_id`, `name` | admin, destructive |
| `list_sources` | `space_id` | admin, read |
| `sync_space` | `space_id`, `force` | admin, write |

`tools/list` is filtered per caller, so a client is only offered what it may use: `ingest` and `delete_document` only when the caller may write to some space, the skills tools while `skills.enabled` is on, and the seven intelligence tools only while intelligence is on (see [Intelligence](../administrator/intelligence.md)). `ask` returns ready-to-cite context and its sources in one call, so it suits a question about internal knowledge. The skills tools are described in [Skills](skills.md).

The space and source tools (`test_source` to `sync_space`) are listed when the console is on, and need a developer or admin, or a token with the `cx:spaces` or `cx:*`
permission, which changes only spaces it may write to. A `source` is what the console's
space form saves, such as `{"type": "github", "repo": "acme/docs", "token": "env:GITHUB_TOKEN"}`; secrets are only ever
`env:` references. Connecting a source that cannot start (a missing setting) fails at once, and a connected space
syncs in the background.

`augment`, `ask_table`, `health` and `usage` are not MCP tools. For `expand`, `diversity` and `max_per_document`, use [REST](rest.md).

## Resources and prompts

- Resource `cx://{space_id}/{document_id}` (Markdown): attach a document you may read. The id may contain `/`.
- Resource `skill://index` (JSON): every file of every skill you may load. Resource `skill://{org}/{name}/{path}`: one skill file.
- Prompt `cited_answer`: arguments `question` and optional comma-separated `spaces`. It returns the top 5 passages as cited context with the question.
- Prompt `use_skill`: argument `name`. It loads the skill and tells the agent to follow it, with its file list.

## Errors

Tool errors carry the same problem details JSON as REST, with `code` and `request_id`. Authentication fails at the HTTP layer.

Behind a gateway, see [AI gateways](ai-gateways.md). Start with [Connect an agent](../get-started/connect-an-agent.md).
