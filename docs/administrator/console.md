---
title: Web console
---

The console is an optional web UI at `/console`, built with React. It shows each person the pages their role may use.

## Build and enable

```bash
make console                                  # builds into console/dist (needs Node and pnpm)
```

```yaml
console:
  enabled: true        # serve /console and its admin endpoints
  allow_install: true  # admins install and uninstall modules; false turns it off
```

Changes made in the console are saved in the data directory: spaces and settings in `spaces.yaml`, uploaded files in `uploads/` (`.contextgw/` by default, `/data` in the image). `values.yaml` is never rewritten.

## Sign in

People sign in to the console with an OpenID Connect application, not with a token. The console has no sign-in page of its own: an unsigned-in visitor is sent to the provider and returns to the page they asked for. Set the application once in `values.yaml`:

```yaml
identity:
  sso:
    issuer: https://idp.example.com/realms/acme   # exactly the provider's issuer; discovery finds the endpoints
    client_id: env:SSO_CLIENT_ID
    client_secret: env:SSO_CLIENT_SECRET          # leave out for a public client (PKCE only)
    redirect_uri: https://contextgw.example.com/console/callback   # register this at the provider
    access:
      allowed_domains: [example.com]              # verified emails only; empty allows any
      require_roles: []                           # sign in only with one of these roles
      mode: auto                                  # auto | approval (new people wait for an admin) | deny (known people only)
```

`redirect_uri` defaults to `<host>/console/callback`. The gateway asks for the `openid profile email` scopes, so a provider that needs a separate roles scope must put roles in the ID token itself. It signs people in with the authorization code flow and PKCE, checks the provider's ID token (signature, issuer, audience, expiry, nonce), and issues the person a session of its own: a revocable token, 8 hours long, in an `HttpOnly` cookie. The provider's tokens are not kept and are never accepted by the API. A person is known by the provider and their `sub`, never by email, and is created the first time they sign in.

Roles come only from the provider and are read again at every sign-in. A provider role named `admin` or `developer` gives that gateway role (the highest one, if there are several; `owner` counts as `admin`). Everyone else is a `member`. Nothing needs configuring for this. Each provider role is also a `group:<role>` grant, so a space that lists `group:engineering` is readable by anyone with the role `engineering`. Removing someone at the provider ends their access when their session does.

Signing out ends the session and, when the provider has an `end_session_endpoint`, signs the person out there too. A back-channel logout from the provider (`/console/backchannel-logout`) ends their sessions as well. The gateway shows a short page only when a sign-in fails (access denied, waiting for approval), and when the provider is not set up or cannot be reached.

With several replicas, set `identity.token_registry: postgres`: people and sessions are then shared. The login state travels in a signed cookie, so the callback can reach any replica.

### What each role sees

| Role | Pages |
|---|---|
| `member` | Profile, Skills, Agents (the ones they issued), Connect, Playground (as themselves), and the Account page |
| `developer` | The member pages, plus Spaces and Graph (and, on spaces they may write, their sources, files, people and settings), every agent and its memories, Apps, Traces of their own organization, and publishing skills |
| `admin` | Every page. Overview replaces Profile at the top of the menu |

On a hosted gateway (tenants on, or a control plane connected), every member of an organization also sees Guardrails, Skill security and Request limits read-only, and only its admins change them. A hosted organization's admin never sees Users, Quality, Plugins, Models, Runtime or Intelligence: those belong to the operator.

Every admin endpoint answers `403` to a role that lacks its permission: the console hides pages, the gateway decides. Anyone with a session may also call `GET /cx/v1/me`, `GET /cx/v1/me/playground`, `POST /cx/v1/me/ask`, and the REST `search` and `memories` routes every token already has. Whoever creates a space may write it. Deleting a space, running the Playground as another agent and listing every token stay with admins.

### Users

The **Users** page lists everyone who has signed in: role, status, last sign-in and live sessions. Open a person for their Profile and Active sessions. With `access.mode: approval`, new people wait there until an admin approves them (`POST /cx/v1/admin/console/users/action` with `approve`). An admin can also disable or enable a person and sign them out everywhere, but not set their role: that is the provider's. Disabling and signing out end the person's sessions at once, and nobody can disable themselves.

### Personal tokens

The console no longer has a page for personal tokens: a person connects a desktop assistant by signing in (below), and agents get a key on the Connect page. The API remains for a console session: `GET`/`POST /cx/v1/me/tokens` and `DELETE /cx/v1/me/tokens/{id}`. A personal token has the person's identity and the same groups or fewer, never more, with `cx:search`, `cx:read` and `cx:write` at most, a lifetime of up to 30 days (a week by default), and a limit of 20 live tokens. A personal token cannot make more. Disabling a person revokes their personal tokens along with their sessions; signing them out everywhere ends sessions only.

### MCP clients and other apps (OAuth)

With the console on, the gateway is an OAuth 2.1 authorization server, and the protected resource metadata (RFC 9728) at `/.well-known/oauth-protected-resource` names it as the authorization server. An MCP client such as Claude Desktop or Cursor needs no token pasted in: it discovers `/.well-known/oauth-authorization-server` (RFC 8414), registers itself (`POST /oauth/register`, RFC 7591: public clients with `https` or loopback redirect URIs), and sends the person to `/cx/v1/oauth/authorize` with PKCE (S256, required). The person signs in with single sign-on if they are not, sees who is asking (an app that registered itself is marked unverified) and, with a checkbox for each, which scopes (`cx:search`, `cx:read`, `cx:write`, never admin), and allows fewer or denies. An app that names no scope gets `cx:search` only. The app then exchanges the code at `/oauth/token` for a token that is the person, one hour long, and a refresh token, 30 days long, that is replaced at every use: one used twice ends the whole family, except a retry within 20 seconds. A refresh can ask for fewer scopes, never more. Codes last a minute and work once. Consent is recorded with a 90-day expiry.

The challenge in a refused request names the gateway's public `https` address, not the plain address a proxy hands over, so a client such as Claude finds where to sign in. On the Connect page, **Connect without a key** and the **Claude and sign-in apps** card show the `/mcp` address to paste and the steps in Claude, Cursor and VS Code; Claude connectors take no key header.

Tokens it issues see only what the person sees, and are revoked at once when the person is disabled. People remove an app they allowed under **My apps** on the Account page's Access tab, which ends its tokens. The **Apps** page (developers and admins) lists every registered app and how many tokens each holds, and removes one. `POST /oauth/revoke` (RFC 7009) lets an app revoke its own. Registration and token requests are rate limited per address; an app that never asks for a token is dropped after 7 days, and a gateway takes at most 100 new apps a day. The session cookie is `SameSite=Lax` so a sign-in that starts at another site (an app's browser window) finds it; state changes still need the console's `X-CX-Console` header.

### The command line (`cx login`)

`cx login --server https://contextgw.example.com` signs a person in from a terminal with a device code (RFC 8628): it prints a short code and a link, the person opens the link, signs in with single sign-on if needed, checks the code and approves, and the command is signed in. The tokens (an access token and a refresh token, renewed as needed) are kept in `~/.config/contextgw/credentials.json`, readable only by the user. `cx whoami` shows who the gateway says you are, and `cx logout` forgets the sign-in and revokes it. The server comes from `--server`, `$CX_SERVER` or `identity.resource`. The endpoints are `POST /oauth/device_authorization` and the `urn:ietf:params:oauth:grant-type:device_code` grant at `/oauth/token`, with `slow_down`, `authorization_pending` and `expired_token` answers; codes last ten minutes and a poll faster than five seconds is told to slow down.

### The first sign-in, and when the provider is down

`cx link` prints a single-use URL that signs one admin in: valid for five minutes (`--ttl` changes it), one use, stored only as a hash, and audited. Run it on the host (`docker exec contextgw cx link`, `kubectl exec ... -- cx link`). It works whether or not `identity.sso` is set, so a new install can reach the console and then set it up, and an outage of the provider does not lock admins out. It is not a bearer token for the API.

```bash
cx serve
cx link                              # a link that signs you in once
```

Open the link. `make start` installs the core, builds the console, indexes and serves.

:::warning
Leave `allow_install` off unless you want admins to run `pip` on the host.
:::

The container image includes the console build, so `/console` is served from it.

For development, `cd console && pnpm install && pnpm dev` serves the UI on port 3000 and proxies `/cx` to `cx serve` on 8080.

To show the console with no gateway behind it, run it in demo mode: `cd console && VITE_DEMO=1 pnpm dev`, then open
`http://localhost:3000/console/`. It opens signed in as an admin, on sample spaces, agents, audit events, traces,
guardrails and modules; changes last until the page reloads. Only a build with `VITE_DEMO=1` includes the sample
data.

## Layout

The console has a top bar (organization switcher, page search, account menu) and a sidebar whose pages sit in groups. `Ctrl+K` or `Cmd+K`, or `/`, opens a search over pages and spaces. The result of an action shows as a toast at the bottom right. Every page refreshes by itself when its data changes ([live updates](#live-updates-and-sync)). Tables sort on their column headers and filter with the search box above them; some rows open in place for details. Settings pages are rows of a label and its control, with **Save** and **Discard** in the page header while there are changes. While the console starts and signs in, it shows a loading screen.

The account menu holds **Profile** (the Account page), **Billing** for an organization's owner when a control plane is connected, **Switch organization** for people in several, and **Sign out**. The Account page has the tabs Profile, Organizations, Access (Connect an agent, and My apps) and Security (sign out, password, and for an account owner, delete the account). The old `/settings` address opens it.

## Pages

A role sees only the pages it may use (see [what each role sees](#what-each-role-sees)).

| Group | Page | What it does |
|---|---|---|
| | Overview | Admins' home: a Get started slider that follows the next step to take, and quick links |
| | Profile | Everyone else's home: who they are, their role, and the spaces they may read and write |
| Resources | Spaces | Documents, files, connectors, guardrails, versions, people and access of each space: snapshot, rollback and resume, sync or re-index |
| Resources | Skills | The skills registry: publish, versions, rollback, access, scan results, usage, and on the Ultimate plan, Insights. See [Skills](../userguide/skills.md) |
| Resources | Graph | Documents, sections, entities and links as your own grants reach them |
| Applications | Agents | Agents that called the gateway, their keys, limits, requests and tokens today, auto discovery and memories by user |
| Applications | Connect | Create a key, choose a client (MCP, Claude Code, Cursor, VS Code, REST, or an app that signs in), copy the ready setup, check the connection and try a prompt |
| Applications | Apps | Apps that signed people in through OAuth: each row opens to show its addresses, registration time and **Remove app** |
| Access control | Access | Why an agent or person can or cannot read a document or a skill |
| Access control | Groups | Groups of users, agents and other groups. See [Groups](../cloud/groups.md) |
| Access control | Users | People who signed in, with approve, disable, enable and sign out |
| Access control | Organizations | Organizations, each with Members, Agents and Settings tabs, invitations, and the default organization |
| Configure | Guardrails | Always on checks, the Content chain as it runs, and **Manage guardrails** to edit it |
| Configure | Skill security | Block and warn levels, trusted sites, the 33 checks and accepted findings. See [Skill security](skill-security.md) |
| Configure | Request limits | A hosted organization's own limits and today's usage. See [Organization guardrails](../cloud/organization-guardrails.md) |
| Monitor | Audit log | Records over time, filtered by who, operation, status, space or document, with export |
| Monitor | Traces | Recent requests as a timeline of their steps. A hosted organization sees only its own |
| Monitor | Quality | Golden-set evaluation (recall, MRR, hit@1, leaks) and the conformance kit |
| Test | Playground | Search as yourself or (admins) as any agent, with Insights; Ask with the language model on a self-hosted gateway. See [Playground and insights](../userguide/playground.md) |
| System | Plugins | Connectors, parsers, guardrails, models and extensions, and a Modules tab for installable modules |
| System | Models | Language model provider, search models, indexing, document parsing and conversations |
| System | Runtime | Result limits, cache, background sync, keyword language, freshness, memory, versions, golden set |
| System | Intelligence | Intelligence features, policies, the review queue and usage. See [Intelligence](intelligence.md) |

## Dependencies

The gateway tracks each service it relies on: PostgreSQL with pgvector always, and Valkey, NATS, the blob bucket, the language model and docling-serve when they are configured. Every 15 seconds the gateway times one light check of each (a `SELECT 1`, a `PING`, a small `GET`, never a write) with a 5-second limit, all at once so one slow service never holds the rest. A service is **slow** when the median of its last three checks is over its usual limit, and **down** when the last check failed. `GET /cx/v1/admin/console/dependencies` returns the same, with the last 40 checks of each. Targets are shown as host and port only, never credentials.

## Spaces and documents

See [Knowledge spaces](../userguide/spaces.md#manage-spaces-in-the-console), [uploads](../userguide/connectors.md#uploads) and [documents](../userguide/documents.md#delete-a-document).

## Models

`GET` and `PUT /cx/v1/admin/console/models`. Choices apply at once and are saved, except the embedding model, which applies after a restart (`POST /cx/v1/admin/console/restart`); stored space documents are then re-embedded. A change to indexing re-indexes every space. LLM-backed steps need a provider first.

## Guardrails and security

`PUT /cx/v1/admin/console/guardrails` saves the chain. `PUT /cx/v1/admin/console/guardrails/settings` edits request limits: `rate_per_minute`, `tokens_per_day`, `rate_store` and `webhook_secret`. Identity and the space policy engine are shown, not changed.

- URLs with passwords, and secrets, are accepted only as `env:NAME` references.
- The console never shows `values.yaml`: it is the starting configuration.

## Runtime

`GET` and `PUT /cx/v1/admin/console/runtime`. Settings are saved to `spaces.yaml`, apply at once and replace the starting ones at startup.

| Setting | Range |
|---|---|
| `max_top_k`, `default_top_k` | 1 to 500; default not above maximum |
| `cache_ttl` | 0 to 86400 seconds |
| `sync_interval` | 0, or 10 to 604800 seconds |
| `analyzer` | `english`, `simple`, `snowball:<language>`; a change re-indexes |
| `freshness_half_life_days`, `freshness_weight` | 0 or more; weight 0 to 1 |
| `memory_scope`, `memory_ttl_days` | `agent` or `user`; 0 or more |
| `versions_keep` | 0 to 100 |
| `golden` | A golden set file on the host |

Storage, NATS and OpenTelemetry are set in `values.yaml` and the deployment, not here.

## Quality

`POST /cx/v1/admin/console/evaluate` (`k`, `mode`) runs the golden set as each case's own principal, without spending agents' rate limits or quotas (`quality` extra). `POST /cx/v1/admin/console/conformance` runs the conformance kit over HTTP as the signed-in admin (`conformance` extra); with a local key set it mints a token that may read nothing for the isolation checks.

## Live updates and sync

`GET /cx/v1/admin/console/events` is a server-sent event stream open to every signed-in person, carrying only their own organizations. Each write sends one `change` event, `{topic, org, ts}`, with no data: the console refetches what it shows. Events have an `id` and replay from `Last-Event-ID`, a heartbeat comes every 15 seconds, and a session may hold 3 streams. Topics include spaces and document ingest, sync status, skills (`skills`), agents and tokens, organizations, members, invitations, groups, module install jobs, and usage and plan changes. Replicas share events through Valkey (`cache.store`); without it a replica updates only its own streams. A hidden tab pauses its stream; after two failed connections the console refreshes every 30 seconds until the stream is back. Syncs run on schedule, on webhooks and on demand (`POST /cx/v1/admin/console/sync`: one space or all, optionally `force`).

## Access

Enter a document ID, an agent, its groups and optionally the user it acts for. The page shows, for each space holding the document, whether that caller can read it and why not.

## Agents

`GET /cx/v1/admin/console/agents` lists agents (only agents: people and their personal tokens are not agents); `POST /cx/v1/admin/console/memories/forget` takes `memory_id`, or `agent` and optionally `user`.

## Modules

`GET /cx/v1/admin/console/modules` lists every plugin and every marketplace module: the version installed, the newest that fits this gateway, where it is in use, and whether it is blocked. `POST .../modules/install` (`extra`, optional `version`), `POST .../modules/update` and `POST .../modules/uninstall` (`extra`) change them, only when `allow_install` is true and only from the modules shipped with the gateway.

In the image, modules installed from the console go to `/data/python` (`PYTHONUSERBASE`, `pip --user`), so they survive restarts and work with a read-only root filesystem. Modules baked in at build time (`--build-arg CONTEXTGW_MODULES=...`) stay in the image and cannot be uninstalled from the console.

Installs check the wheel's sha256 and the dependency lock's hashes. Uninstalling is refused while the module is in use. A result with `restart_required` means a feature module's packages were already loaded; the page then offers a restart. See [Optional modules](../installation/optional-modules.md), and [Modules](../developers/modules.md) to publish your own.

Every console endpoint (`/cx/v1/admin/console/...`) needs the permission of a role that may use it: most need an admin. Operations are audited like any other. `/console` and `/console/` both open the UI.

## Playground

See [Playground and insights](../userguide/playground.md). In short: everyone searches as themselves; an admin can pick **Run as** an agent and **Acting for** a person; admins see Insights under the results; and on a self-hosted gateway with a language model on the Models page, an **Ask** tab answers with sources and the exact prompt, which can be copied as cURL for `/v1/chat/completions`. A run is audited as the person who ran it (`console_playground_search`, `console_playground_ask`) and is never charged to the agent's rate limit or token quota. Admin endpoints: `GET /cx/v1/admin/console/playground` (agents and models), `POST .../playground/search` and `POST .../playground/ask`.
