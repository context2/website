---
title: AI gateways
description: Run Context Gateway behind an AI or API gateway that forwards the caller's token, with the bundled agentgateway and Kong stacks.
---

Context Gateway works on its own or behind any AI or API gateway. The gateway decides whether an agent may reach it. Context Gateway validates the token again and decides what the agent may read. So every setup must **forward the caller's token**.

## Choose a binding

| Gateway feature | Point it at |
|---|---|
| MCP proxy or MCP target | `/mcp` |
| REST API import | `/cx/v1/openapi.json` |
| LLM route | `/v1/chat/completions` ([passthrough](augment.md#chat-passthrough), needs `llm.upstream`) |
| Request callout | `POST /cx/v1/augment` |
| Agent delegation | `/a2a` and `/.well-known/agent-card.json` |

Behind a proxy, set the public URL so auth discovery is right:

```yaml
identity:
  resource: https://cx.example.com
```

## Bundled stacks

Run these from the repository root. Each extends the `provider` service of `deploy/compose.yaml` (the image, with Valkey, NATS and OPA inside) and runs `postgres` beside it. Create the local key set first, for example with `cx token dev-assistant`; the stack mounts `.contextgw/jwks.json` into `/data/jwks.json`.

These gateways verify the token's signature, so mint tokens for them with `cx token <agent> --jwt`. The default `cx_` token is opaque and only the gateway can check it.

### agentgateway

```bash
docker compose -f deploy/gateways/agentgateway/compose.yaml up --build
```

MCP is at `http://localhost:3000/mcp`. `config.yaml` checks the JWT strictly (issuer `contextgw`, audience `cx`, keys from `.contextgw/jwks.json`) and passes it through.

### Kong

```bash
docker compose -f deploy/gateways/kong/compose.yaml up --build
```

Kong 3.9 runs without a database on `:8000`, with its admin API on `:8001`. `kong.yaml` routes `/cx/v1`, `/mcp`, `/v1/chat/completions`, `/a2a` and the agent card, forwards `Authorization`, and rate-limits to 120 requests a minute. The `/.well-known/context-provider` and `/.well-known/oauth-protected-resource` paths are not routed; add them if clients discover through Kong.

Check either stack end to end (search works, a missing token gets `401`):

```bash
make smoke GATEWAY=kong          # or agentgateway
```

### A third stack

`deploy/gateways/` holds one more stack, for an AI gateway that ships as a vendor release bundle. It registers Context Gateway as an MCP proxy and a REST API, and needs that bundle downloaded first. Its `README.md` in the repository has the steps and its variables.

## Other gateways

| Gateway | How |
|---|---|
| Envoy AI Gateway | Register the MCP endpoint as an MCP backend |
| LiteLLM | Register the MCP server, or point a model route at the chat passthrough |
| No gateway | Agents connect directly with their own token |

These are configuration recipes; the repository ships no files for them.
