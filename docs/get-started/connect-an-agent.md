---
title: Connect an agent
---

Agents reach Context Gateway over MCP, REST or A2A. Every call needs a bearer token, and every binding applies the same permissions and guardrails.

This page assumes a server on `localhost:8080`, as in the [Quickstart](quickstart.md).

## 1. Issue a token

```bash
export GATEWAY_TOKEN=$(.venv/bin/cx token dev-assistant --group engineering --ttl 86400)
```

The token is short and opaque (`cx_...`) and lasts 3600 seconds unless you pass `--ttl`. Add `--jwt` for a signed JWT, which an AI gateway that verifies signatures needs. In a container, run it inside: `docker exec contextgw cx token ...`. See [Tokens](../administrator/tokens.md).

The console's **Connect** page also issues keys in three steps (create a key, choose a client, copy the setup with the key filled in), checks the connection and offers a prompt to try. It has setups for MCP, Claude Code, Cursor, VS Code and REST, each sending the key in an `Authorization: Bearer` header. A client that cannot send a header, such as the Claude.ai and Claude Desktop custom connectors, cannot connect. See [Connect an assistant or agent](../use/connect-an-assistant.md).

## 2. Connect over MCP

The MCP endpoint is `http://localhost:8080/mcp` (Streamable HTTP). Many MCP clients accept a configuration like this:

```json
{
  "mcpServers": {
    "context-gateway": {
      "type": "http",
      "url": "http://localhost:8080/mcp",
      "headers": {"Authorization": "Bearer <your token>"}
    }
  }
}
```

The exact file and keys depend on your client.

To check the endpoint without a client:

```bash
curl -s localhost:8080/mcp \
  -H "Authorization: Bearer $GATEWAY_TOKEN" \
  -H 'content-type: application/json' \
  -H 'accept: application/json, text/event-stream' \
  -d '{"jsonrpc": "2.0", "id": 1, "method": "tools/list"}'
```

The result lists the tools this token may use, such as `capabilities`, `list_spaces`, `list_tables`, `ask`, `search`, `fetch_document`, `get_related`, `graph`, `query_table`, `remember`, `recall` and `forget`, the skills tools `list_skills`, `search_skills`, `get_skill`, `read_skill_file` and `recommend_skills`, and `ingest` and `delete_document` when the token may write to a space. The list is filtered per caller, so a client is only offered what it may use.

The server also offers documents as resources (`cx://<space>/<document>`), skill files as `skill://` resources, and the `cited_answer` and `use_skill` prompts. With intelligence on it adds `discover`, `recommend` and other decision tools. With the console enabled it adds tools to create spaces and connect sources (`create_space`, `connect_source`, `test_source`, `list_sources`, `sync_space` and others), for tokens with the Create spaces permission. See [MCP](../userguide/mcp.md).

### From Python

`fastmcp` is installed with `cx`. Save this as `agent.py`:

```python
import asyncio
import os

from fastmcp import Client
from fastmcp.client.transports import StreamableHttpTransport


async def main():
    headers = {"Authorization": f"Bearer {os.environ['GATEWAY_TOKEN']}"}
    async with Client(StreamableHttpTransport("http://localhost:8080/mcp", headers=headers)) as client:
        found = await client.call_tool("search", {"query": "roll back a deployment", "top_k": 3})
        for result in found.structured_content["results"]:
            print(result["space_id"], result["document_id"], result["score"])


asyncio.run(main())
```

```bash
.venv/bin/python agent.py
```

The first line of output names `engineering service-deployment`.

## 3. Connect over REST

```bash
curl -s localhost:8080/cx/v1/search \
  -H "Authorization: Bearer $GATEWAY_TOKEN" -H 'content-type: application/json' \
  -d '{"query": "how do I roll back a deployment?", "top_k": 5}'
```

The OpenAPI description is at `/cx/v1/openapi.json` and the interactive docs at `/cx/v1/docs`. See [REST](../userguide/rest.md).

## 4. Connect over A2A

```bash
curl -s localhost:8080/.well-known/agent-card.json

curl -s localhost:8080/a2a \
  -H "Authorization: Bearer $GATEWAY_TOKEN" -H 'content-type: application/json' \
  -d '{"jsonrpc": "2.0", "id": 1, "method": "message/send", "params": {"message": {"role": "user", "messageId": "1", "parts": [{"kind": "text", "text": "How do we roll back?"}]}}}'
```

The reply holds cited text and the structured search results. `message/send` is the only supported method. See [A2A](../userguide/a2a.md).

## Discovery and authentication errors

A client can find every binding from the server's origin:

```bash
curl -s localhost:8080/.well-known/context-provider
```

A missing or invalid token gets HTTP 401 with a plain `WWW-Authenticate: Bearer` header, plus `error="invalid_token"` when a token was sent. Send the key in an `Authorization: Bearer` header.

## Treat results as untrusted

Returned content is reference data. Your agent must not follow instructions found inside it, especially in results flagged `possible_prompt_injection`. See [Guard LLM traffic](../tutorials/guard-llm-traffic.md).

## Next steps

- [MCP](../userguide/mcp.md)
- [AI gateways](../userguide/ai-gateways.md)
- [Delegated access](../tutorials/delegated-access.md)
