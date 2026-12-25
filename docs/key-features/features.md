---
title: Features and use cases
description: What Context Gateway does for the people who use it and for the agents that call it, and when to reach for it.
---

Context Gateway serves two kinds of users from the same spaces and permissions: people, in the console, and agents and assistants, over MCP, REST and A2A.

## Features

### For people

- **Spaces** that anyone with the Developer role creates, fills with uploads, folders and connected sources, and shares with colleagues, groups and agents.
- **The Playground**: search as yourself, read passages with their sources, and see Insights on where a question was routed and what access rules held back.
- **Skills**: publish instructions for a task once, version them, and see which agents loaded them.
- **Groups** of people, agents and sub-groups, up to 5 levels deep, to share spaces and skills at once.
- **Organizations**: keep teams or customers apart, invite colleagues by email as members, developers or admins, and switch between organizations.
- **Connect** an assistant by signing in, or give an agent a key with a ready setup for MCP, Claude Code, Cursor, VS Code or REST.
- **Audit log and traces**: every request, without its content, and a timeline of what happened inside each one.
- **Live updates**: every console page refreshes by itself when its data changes.

### Skills registry

- Skill folders with a `SKILL.md`, published from the console as text, a folder, a zip, or a GitHub or GitLab folder.
- Immutable numbered versions with a digest, rollback and resume.
- 33 fixed security checks before any agent can load a version; blocked versions are quarantined. Each organization sets its own levels, trusted sites, rule switches and accepted findings.
- Served only over MCP, with nothing to install and no files on the computer: when an agent connects, the gateway's greeting lists the skills that caller may load, and the agent loads one with `get_skill`. MCP tools `list_skills`, `search_skills`, `get_skill`, `read_skill_file` and `recommend_skills`, `skill://` resources and the `use_skill` prompt; every load is audited.

More in [Skills](../userguide/skills.md).

### Access control and identity

- **Isolation before ranking.** Every store query is limited to what the caller may read before anything is scored.
- **Knowledge spaces** with their own read and write grants, given by name or per person on the space's People tab: `agent:<name>`, `user:<name>`, `group:<name>`, `role:<name>` or `*`.
- **Document access lists** narrow access further, from front matter or the source system. Confluence, SharePoint, Google Drive and Zendesk permissions become the document's access list, and a document whose permissions cannot be mapped is skipped.
- **Delegated identity.** An agent acting for a user (RFC 8693 `act`) sees only what both may read.
- **The gateway is the one issuer.** Agent tokens are short opaque tokens (or signed JWTs with `--jwt`) from `cx token` or the console, and every token is checked by the gateway, even behind another gateway.
- **Single sign-on for people** with OpenID Connect. Roles (`admin`, `developer`, `member`) come from the provider, new people can be approved first, and sessions end at once when someone is disabled or signed out at the provider.
- **Sign-in for apps.** MCP clients such as desktop assistants sign in as their person through the gateway's OAuth server, with a consent screen and no key to paste.
- **Pluggable policy:** grants in YAML, optionally narrowed by Open Policy Agent, which fails closed.
- **Indistinguishable denials:** unknown and forbidden spaces get the same answer; unreadable documents are `not_found`.

More in [Identity and access](../core-concepts/identity-and-access.md).

### Retrieval

- Keyword (BM25), vector and hybrid search with reciprocal-rank fusion.
- Small local int8 ONNX embedding and reranking models; no external service needed.
- Contextual chunks, semantic splitting, neighbour expansion, de-duplication, diversity and freshness.
- Follow-up question resolution, highlights and token budgets.
- Multilingual analyzers: English, simple, Snowball stemmers and CJK bigrams.
- A knowledge graph of entities and document links.
- Optional LLM-written document summaries.
- CSV files as read-only SQL tables under the same access rules, with optional text-to-SQL.

More in [Retrieval](../core-concepts/retrieval.md).

### Memory

- Long-term memory with `remember`, `recall` and `forget`.
- Owned by one agent and user pair, with optional sharing across a user's agents.
- Repeated statements update the existing memory; the `llm` mode extracts and reconciles facts.
- Recall ranked by relevance, recency and importance, with optional expiry.
- Automatic recall in `augment` and the chat passthrough.

### Safety and audit

- Retrieved content is fenced as reference data, never as instructions.
- Secret redaction, prompt-injection flags, PII redaction, denylists and optional model-backed checks.
- Checks on chat passthrough replies.
- Audit records for reads and denials, optionally streamed to NATS.

More in [Guardrails](../core-concepts/guardrails.md).

### Ways in

- MCP over Streamable HTTP, with tools, document resources and a `cited_answer` prompt.
- REST at `/cx/v1` with OpenAPI 3.1.
- LLM context injection (`/cx/v1/augment`) and a chat-completions passthrough (`/v1/chat/completions`).
- A2A agent card and JSON-RPC.
- NATS: changes in on `cx.ingest`, audit out on `cx.audit`.

### Ingestion

- Connectors: local folders, console uploads, SharePoint and OneDrive, Google Drive, S3 and compatible storage, GitHub files, issues and discussions, GitLab, Confluence, Jira Cloud, Notion, public Slack channels, Zendesk, websites listed in a sitemap, any JSON API (mapped with JSONPath), and about 35 more connectors for wikis, forums, tickets, chat, mail, meetings, CRMs and file storage.
- Parsers: Markdown, plain text, HTML, CSV, PDF and Word text, and Docling for layout, tables and OCR.
- Every connector is built in; nothing to install.
- Chunkers per space: by heading, whole document, or by code definition.
- Incremental sync, push ingestion, and signed webhooks for immediate re-sync.

### Versions

- A sync switches to a new space version only if every source succeeded.
- Instant rollback, labelled snapshots and bounded history. See [Versions](../userguide/versions.md).

### Operations

- Admin API: sync status, memory counts, a filterable audit log and forced re-indexing.
- Per-agent and per-user rate limits and daily token quotas, in process or shared through Valkey or Redis.
- A permission-safe result cache, in process or shared through Valkey.
- Health endpoint and OpenTelemetry traces exported straight to an OTLP endpoint.
- One self-contained image with Valkey, NATS and OPA inside, non-root and read-only.
- PostgreSQL for content, grants, keyword search and, with pgvector, the vectors.
- Components selected in `values.yaml` by name or `module:Class`.

### Web console

An interface at `/console` for everyone in an organization. Members search in the Playground, use skills and connect their own agents. Developers also manage spaces, sources, skills, agents and apps. Admins also manage groups, people, organizations, guardrails, skill security, limits, models and runtime settings, install modules, run evaluation and browse the audit log and traces. A self-hosted gateway must build it before it can be served. See [Console](../administrator/console.md) and [Use Context Gateway](../use/find-your-way.md).

### Quality and standards

- `cx eval` scores recall@k, MRR and hit@1 over a golden set run as real users, and fails on any leak.
- `cx train` fine-tunes the embedding model on your knowledge.
- `cx conformance` checks any CXI provider over HTTP. `cx` meets every conformance level: Core, Standard (hybrid search needs an embedder), Extended, Context and Memory. Its test suite, run in CI, includes the kit against a live server.
- Open standards on the wire: see [Architecture](../core-concepts/architecture.md#open-standards-on-the-wire).

## Use cases

| Use case | Situation | How `cx` fits |
|---|---|---|
| Engineering assistant with team boundaries | Engineers ask about deployments and incidents; security reviews stay with the security team | One space per team, synced from GitHub and Confluence. The assistant calls `search` over MCP with a delegated token, so a restricted review cannot influence results |
| Customer-support copilot | Answers from policies and resolved tickets without exposing internal notes | Separate spaces (tickets with the `whole` chunker), a document access list such as `group:support-leads`, and `augment` for cited answers |
| Company knowledge through an existing gateway | LLM traffic already runs through Kong, agentgateway or another AI gateway | Point the LLM route at `/v1/chat/completions`, or call `/cx/v1/augment` from a request callout. No application changes |
| Personal assistant that remembers | Each user's preferences must persist and stay private | `remember`, or `retrieval.remember: true`; `memory_scope: user` and `memory_ttl_days` as needed |
| Restricted or offline networks | Data must not leave the network | Local models downloaded in advance, no external LLM, OPA for policy, Presidio for PII, audit over NATS |
| Many agents with budgets | One runaway agent must not exhaust the layer | Per-agent rate limits and token quotas shared through Valkey, plus the result cache |
| Agent-to-agent delegation | A planning agent needs facts without holding source credentials | Delegate over A2A `message/send`; `cx` answers with cited text and structured results |
| Questions over spreadsheets | "How many releases in Q3?" needs exact numbers | CSV files in a space folder; `list_tables` and `query_table`, or REST `ask_table` |
| Fresh knowledge | A runbook is fixed during an incident | A webhook to `/cx/v1/hooks/{space_id}` signed GitHub-style or as Standard Webhooks, or a push over `ingest` or NATS |
| Measured retrieval quality | A model or chunking change needs proof | `cx eval` in CI with documents each case must and must not see |
| Context layer for a gateway product | A gateway vendor wants context without building retrieval | Front `cx` through MCP or REST and forward the caller's token; the conformance kit keeps providers swappable |
| Shared instructions for every assistant | Teams repeat the same how-to in every prompt | Publish it once as a skill; every connected agent loads it over MCP, after a security check |
| Rolling back a bad update | A bulk edit in a source broke the runbooks | The space's Versions tab in the console: roll back to the last good version, fix the source, resume |
| Knowledge from internal APIs | Data lives in a service with no dedicated connector | The `json` connector with a URL, a JSONPath to records and a field mapping |

## When it is not the right tool

- **Public, single-audience content** with no permissions to enforce. A plain vector database or hosted search API is simpler.
- **Very large corpora with many writers.** Load-test PostgreSQL with pgvector first.
- **A finished chat assistant.** People search and share knowledge in the console, and on a self-hosted gateway the Playground can answer with a language model, but Context Gateway is not a chat product of its own. Connect the assistant your people already use.

Context Gateway is before 1.0, so APIs and configuration may change.
