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

The exact file format depends on the client. Get a token on the console's Connect page or as described in [Tokens](../administrator/tokens.md). A person signed in through single sign-on can also create a personal token under My tokens in Settings.

## Authorization

A request to `/mcp` without a valid bearer token gets HTTP `401` with a `WWW-Authenticate: Bearer resource_metadata=...` challenge. The metadata (RFC 9728) at `/.well-known/oauth-protected-resource/mcp` names the gateway as the authorization server, so an MCP client can register itself, send the person to a consent screen and receive tokens without a pasted header. An app that asks for no scope gets `cx:search` only. Behind a proxy, set `identity.resource` to the public URL. Every tool call authenticates again.

## Tools

| Tool | Arguments | Kind |
|---|---|---|
| `capabilities` | none | read |
| `list_spaces` | none | read |
| `ask` | `question`, `spaces`, `top_k` | read |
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
| `discover` | `query`, `top_k` | read, intelligence |
| `recommend` | `task`, `kind` | read, intelligence |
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
| `list_skills` | `cursor`, `limit` | read, skills |
| `search_skills` | `query`, `top_k` | read, skills |
| `get_skill` | `name`, `version` | read, skills |
| `read_skill_file` | `name`, `path`, `version` | read, skills |
| `sync_skills` | `names` | read, skills |

Each caller is offered only the tools it may use. The intelligence tools are listed when intelligence is on. The last
seven are listed when the console is on, and need a developer or admin, or a token with the `cx:spaces` or `cx:*`
permission, which changes only spaces it may write to. They run the console's own checks and return its errors.

`read` and `write` take `"*"` for everyone, or `agent:<name>` (a registered agent), `user:<email>` or `group:<name>`.
A customer of a hosted gateway names only its own groups, people and registered agents, or `"*"`. A `source` is what the
console's space form saves, such as `{"type": "github", "repo": "acme/docs", "token": "env:GITHUB_TOKEN"}`; secrets are
only ever `env:` references. On a hosted gateway a customer cannot save tokens yet, connect a folder on the gateway or connect a source that
reads one of the gateway's environment variables, so it connects sources that need none of these; testing a source also
checks the plan's connectors. Connecting a source that cannot start (a missing setting) fails at once, and
a connected space syncs in the background.

`augment`, `ask_table`, `health` and `usage` are not MCP tools. For `expand`, `diversity` and `max_per_document`, use [REST](rest.md).

## Resources and prompts

- Skills: `skill://index` lists every file of every skill you may load, `skill://<organization>/<skill>/<path>` is one file, and the `use_skill` prompt. The skills tools and these are listed when the skills registry is on; on a hosted gateway that is the Standard and Ultimate plans, and Basic answers `Skills are on the Standard plan and above.`. See [Skills](../cloud/skills.md).
- Resource `cx://{space_id}/{document_id}` (Markdown): attach a document you may read. The id may contain `/`.
- Prompt `cited_answer`: arguments `question` and optional comma-separated `spaces`. It returns the top 5 passages as cited context with the question.

## Errors

Tool errors carry the same problem details JSON as REST, with `code` and `request_id`. Authentication fails at the HTTP layer. A plan limit answers `quota_exceeded`, such as `Your plan allows up to 5 spaces.`, and a connector the plan lacks answers `plan_required`.

Behind a gateway, see [AI gateways](ai-gateways.md). Start with [Connect an agent](../get-started/connect-an-agent.md).
