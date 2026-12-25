---
mdx:
  format: mdx
title: Concepts
---

import Diagram from '@site/src/components/Diagram';

## One place, people and agents alike

Context Gateway holds a company's knowledge in one place. **People** use it directly in the console: they fill spaces, search them in the Playground, share them and publish skills. **Agents and assistants** use the same spaces and skills over MCP, REST or A2A. Both go through the same rules: a space's access list, a document's own access list, the organization boundary and the guardrails. An agent acting for a person sees only what both of them may read.

## Terms

| Term | Meaning |
|---|---|
| Organization | A team's or customer's own area: its spaces, skills, groups, agents, people and audit records, kept apart from every other organization |
| Knowledge space | An isolated, named collection of indexed knowledge with its own read and write lists. The unit of sharing and isolation |
| Document | One item from a source: a page, file, ticket, thread, record or table |
| Chunk (passage) | A retrievable fragment of a document, with metadata. Searches return chunks |
| Source, connector | Where a space gets its documents: uploads, a folder, or a system such as a Git repository or a wiki. A connector is the plug-in that reads one kind of source |
| Skill | A versioned folder of instructions with a `SKILL.md` file, published once for the organization and loaded by agents |
| Person, user | Someone who signs in. Written `user:<name>` in access lists |
| Agent | A program that calls the gateway with a key, written `agent:<name>`. It may act for a person |
| App | A program a person allowed to act for them by signing in, such as a desktop assistant |
| Group | A named set of people, agents and other groups, written `group:<name>` |
| Role | What a person may manage: `member`, `developer` or `admin`. A role never opens a space, except that an admin may read every space |
| Grant | A string in an access list: `agent:<name>`, `user:<name>`, `group:<name>`, `role:<name>` or `*` (everyone in the organization) |
| Principal | The identity a request is evaluated against: an agent, and optionally the user it acts for |
| Key, access token | What an agent sends to prove who it is. Issued on the Connect page or with `cx token` |
| Guardrail | A step that masks or flags text before it is returned |
| Flag | A marker on a result, such as `secret_redacted` or `possible_prompt_injection` |
| Token budget | The maximum number of tokens of content a response may return |
| Memory | A short fact an agent keeps about the user it acts for |
| Plan | On Context Gateway Cloud, what an organization may hold and use: Basic, Standard or Ultimate |
| Consumer, provider | In CXI terms: a client of the gateway (an agent, an AI gateway or an API gateway), and a service that implements CXI, such as Context Gateway |

## Organizations

Every request belongs to one organization, and nothing crosses the boundary between organizations: not spaces, documents, skills, groups, agents, memories nor audit records. On Context Gateway Cloud a person owns up to 3 organizations and joins others by invitation; see [Organizations and plans](../cloud/organizations-and-plans.md). A self-hosted gateway has one organization, `root`, unless you declare more; see [Organizations](../administrator/organizations.md).

## Skills

A skill is a folder with a `SKILL.md` file: a header with a name and a description, then instructions for an agent. Each publish makes an immutable numbered version, which is scanned before any agent can load it. Agents find and load skills over MCP with `list_skills`, `search_skills` and `get_skill`. Access uses the same grants as spaces. See [Skills](../userguide/skills.md).

## Knowledge spaces

A space is declared in `values.yaml` (or created in the console) with its access grants and its sources:

```yaml
spaces:
  engineering:
    name: Engineering
    description: Service guides, architecture and incident reviews
    read: [group:engineering, agent:dev-assistant]   # who may enter the space
    write: [group:engineering]                       # who may ingest or delete
    path: examples/knowledge/engineering             # a folder source
    chunker: headings                                # headings | whole | code
    connectors: []                                   # further sources
```

Optional per-space settings are `guardrails`, `guardrails_off` and `trust` (see [Guardrails](guardrails.md)). See [Spaces](../userguide/spaces.md) and [Connectors](../userguide/connectors.md).

## Documents and chunks

A **document** has an id, a title, a source URL, a last-updated time and a read access list. In a folder source, the id is the relative path without its extension. Markdown and text files may carry front matter:

```yaml
---
title: Security incident review
source_url: https://docs.example.com/engineering/incident
last_updated: "2026-11-03T12:00:00Z"
acl:
  read: [group:security]
---
```

Front-matter `entities` and `related` feed the knowledge graph.

A **chunker** splits each document, per space:

| Chunker | Unit | Default maximum size | Suits |
|---|---|---|---|
| `headings` | one chunk per heading section | 1600 characters, overlap 200 | Docs, wikis, runbooks |
| `whole` | the whole document | 8000 characters, overlap 400 | Tickets and threads |
| `code` | one chunk per top-level definition | 2400 characters, no overlap | Source code |

Long units split at paragraph, sentence and word boundaries. Each chunk starts with its heading path, and chunk ids stay stable across re-indexing and versions.

:::note
A space's `path` folder picks up `.md`, `.txt`, `.html` and `.csv` files by default. The GitHub connector picks up `.md`, `.txt` and `.html`. See [Documents](../userguide/documents.md) for other file types.
:::

## Pushed documents

Besides syncing, a caller with write access can push a document with `ingest` and remove one with `delete_document`. Pushed content is Markdown or plain text, and goes through the same pipeline as connector content. See [Documents](../userguide/documents.md).

## Structured tables

CSV files in a space's `path` folder are indexed as searchable row groups, and are also available as read-only SQL tables to callers who may read the document. Queries allow `SELECT` only, are aborted after 2 seconds, and return 200 rows by default (1000 at most). `ask_table` writes the SQL with the LLM upstream. See [Tables](../userguide/tables.md).

## Knowledge graph

Entities (from front matter, or found by the `llm` extractor) and links between documents (Markdown and `[[wiki]]` links) form a graph. `graph` returns the caller's map: spaces hold documents, and documents hold sections with their chunk id and size. `get_related` follows the links. Documents the caller cannot read never appear, and neither do links to them.

## Space versions

With versioning on (`versions.keep`, 5 by default), every sync that changes a space builds the next version (`v1`, `v2`, and so on).

<Diagram name="versions" />

- Readers never see a half-built version. A sync that changes nothing creates no version.
- A version shares unchanged content with the one before it, so only changed documents take new space.
- **Rollback** serves an earlier version at once and pins the space. Syncs skip it until you resume.
- **Snapshots** freeze the current content under a label. Labelled versions are never pruned.
- `ingest`, `delete_document` and NATS changes modify the active version in place.
- Other replicas pick up a rollback within about five seconds.
- Memories are not versioned. `versions.keep: 0` turns versioning off.

See [Versions](../userguide/versions.md).

## Memory

Agents keep what users tell them across conversations.

| Operation | Effect |
|---|---|
| `remember` | Takes chat messages (only the user's turns count) or one statement |
| `recall` | Returns the most relevant memories for a query, or lists them newest first without one |
| `forget` | Deletes one memory by id, or all of the caller's memories |

- A memory belongs to the exact agent and user pair in the token. Another user, another agent acting for the same user, or the agent acting alone sees nothing.
- `memory_scope: user` shares a user's memories across all agents acting for that user.
- Memories never appear in knowledge operations such as `search`, `list_spaces`, `graph` or `fetch_document`.
- The `verbatim` plug-in keeps statements as said and replaces near-duplicates. The `llm` plug-in extracts facts and adds, updates or deletes memories.
- Recall ranks by relevance, recency and importance. `llm` rates importance from 0 to 1; `verbatim` uses 0.5.
- `memory_ttl_days` forgets memories not updated for that long.

See [Memory](../userguide/memory.md).

## Audit record

Operations that read or change data write one JSON line to `storage.audit`: time, request id, agent, user, operation, spaces, document ids, policy decisions, guardrail flags, any error code, and trace ids. Denied calls are recorded too. Content, queries and tokens are never logged. `capabilities`, `usage` and `health` are not audited, and a request refused at authentication never reaches the audit log. See [Observability](../administrator/observability.md).
