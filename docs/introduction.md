---
mdx:
  format: mdx
title: Introduction
description: Context Gateway is one place for company knowledge that people search directly and that agents and assistants use through the same spaces and permissions.
slug: /
---

import Diagram from '@site/src/components/Diagram';

import Cards from '@site/src/components/Cards';

Context Gateway is one place for your company's knowledge. People use it directly: they collect documents into **spaces**, search them, share them with colleagues and publish **skills**. Agents and AI assistants use the very same spaces and skills, through the same permissions. Whoever asks, a person or an agent acting for a person, gets only what they may read, with the source of every passage.

It comes from CXT2, as a hosted service, Context Gateway Cloud, or as software you run yourself.

<Diagram name="intro" />

## What people do with it

- **Collect knowledge in spaces.** Upload files and folders, or connect the systems you already use, such as Git repositories, wikis and websites.
- **Search your spaces.** Search in the console's Playground and get passages with their sources, and see why those results were chosen.
- **Share with the right people.** Give a space to colleagues, groups or agents. Nobody sees a document they could not open themselves.
- **Publish skills.** Write instructions for a task once. Every connected assistant can load them, after a security check.
- **Connect assistants.** Assistants, agents and scripts get a key with its own access, sent in an `Authorization: Bearer` header.
- **See what was asked.** Every request is in the audit log, without its content.

Start with [Use Context Gateway](use/find-your-way.md) for a step-by-step guide.

## What it does for agents

Agents ask Context Gateway for knowledge over MCP, REST or A2A, behind any AI gateway or none. It answers with passages that are cited, filtered to what the caller may read, checked by guardrails, and sized to a token budget. It also remembers what users tell their agents, and serves the organization's skills. It implements the [Context Interface Specification](reference/specification.md) (CXI), a vendor-neutral contract for serving context.

<Cards items={[
  { icon: 'grants', title: 'Access before ranking', text: 'Access is enforced inside every search, so hidden documents never shape results or scores.' },
  { icon: 'pii-redaction', title: 'Delegation as intersection', text: 'An agent acting for a person sees only what both may read.' },
  { icon: 'cross-encoder', title: 'Hybrid retrieval', text: 'Keyword and vector search with reranking, freshness and a knowledge graph.' },
  { icon: 'secrets-redaction', title: 'Guardrails', text: 'Secret masking on every answer, personal data masking, prompt injection flags and per-space chains.' },
  { icon: 'files', title: 'Skills registry', text: 'Versioned skill folders, scanned before agents load them over MCP.' },
  { icon: 'verbatim-memory', title: 'Memory, versions and audit', text: 'Per-agent memory, rollback to any kept space version, and an audit record for reads and denials.' },
]} />

## Two ways to run it

| | Context Gateway Cloud | Self-hosted |
|---|---|---|
| Who runs it | CXT2 | You, with Docker Compose or Kubernetes |
| Where to start | [console.cxt2.xyz](https://console.cxt2.xyz) | [Installation](installation/overview.md) |
| Organizations and plans | Up to 3 organizations, each on Basic, Standard or Ultimate | No plans and no plan limits |
| Guides | [Cloud](cloud/organizations-and-plans.md) | [Administrator](administrator/console.md) |

## Try it on your own machine

You need Python 3.11 or newer and PostgreSQL with pgvector. From a checkout of the [repository](https://github.com/context2/contextgw):

```bash
python3 -m venv .venv && .venv/bin/pip install -e ".[onnx,documents,tiktoken]"
.venv/bin/cx serve                           # REST and MCP on :8080
.venv/bin/cx link                            # a link that signs you in to the console
```

The web console at `http://localhost:8080/console` also needs a build (`make console`, which needs Node.js and pnpm). The [quickstart](get-started/quickstart.md) walks through the whole path.

## Project status

Context Gateway is before 1.0, so APIs and configuration may change. The code is proprietary and all rights are reserved by CXT2. The specification is licensed under Apache License 2.0, so anyone may implement it.

## Where to go next

<Cards items={[
  { icon: 'links', title: 'Use Context Gateway', text: 'Task guides for everyone who uses the console.', to: '/docs/use/find-your-way' },
  { icon: 'files', title: 'Concepts', text: 'Spaces, skills, organizations and the rest of the vocabulary.', to: '/docs/core-concepts/concepts' },
  { icon: 'safety-classifier', title: 'Features and use cases', text: 'What it does, and when to reach for it.', to: '/docs/key-features/features' },
]} />
