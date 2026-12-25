---
title: Control plane
description: "The API a separate control plane uses to run the gateway for many customers: organizations, plans, usage, people and modules."
---

A separate service, the **control plane**, can run the gateway for many customers: it owns plans, prices, billing and sign-up, and uses this API to create each customer's organization, give it a plan and read what it used. The gateway enforces and counts; it keeps no prices and no payment state.

CXT2's own control plane, Context Gateway Control, is the service behind Context Gateway Cloud. Operators use its console to register and connect gateways, adopt the accounts people create by signing in, set each organization's plan, limits and status, edit plans, roll models out, manage each gateway's modules, read usage and send invoices. Customers use its account pages at `/account` (Overview, Organizations, Billing, Plans and Profile) to choose plans and pay; see [Billing and your account](../cloud/billing.md). It talks to each gateway only through the API on this page.

Without a control plane nothing here exists. Setting `control.issuer` mounts `/cx/v1/control`. The gateway stays a plain install until the control plane **connects**, and then turns on managed mode.

## Managed mode

Once connected:

- organizations are enforced for every call, and a token with no organization reaches only `root`;
- the plan of each organization is enforced (below);
- usage is counted per organization and day;
- the console cannot create, edit or delete organizations.

`DELETE /cx/v1/control/connect` turns it off. Organizations, plans and usage stay.

## Authentication

Every call carries a JWT from the control plane, in `Authorization: Bearer`. It must be signed with the shared `control.secret` (HS256) or a key of `control.jwks`, name `control.issuer` as `iss` and `control.audience` (default `contextgw-control`) as `aud`, carry `sub`, `iat` and `exp` with a lifetime of at most `control.max_age` seconds, and have `control` in its `scope`. User and agent tokens never work here, and this token never works anywhere else. Each call is audited with the organization it acts on.

## Endpoints

| Call | Does |
|---|---|
| `GET /manifest` | The adapter version, the limits and features this gateway enforces, and the usage counters |
| `POST /connect` `{name, console_url}` | Connects and turns managed mode on |
| `DELETE /connect` | Disconnects |
| `GET /orgs`, `GET /orgs/{id}` | Organizations with their space counts and plans |
| `PUT /orgs/{id}` | Creates or changes an organization: `name`, `description`, `parent`, `logo_url`, `status`, `plan` |
| `DELETE /orgs/{id}?purge=true` | Deletes one with no children; without `purge` it must have no spaces, with it its spaces and their documents are removed first |
| `GET /models` | What each organization's plan names, and what this gateway runs |
| `GET /modules` | Installed and available modules, as the console lists them |
| `POST /modules/install`, `/update`, `/uninstall` `{extra, version}` | Changes a module with the console's checks and marketplace |
| `POST /restart` | Restarts the gateway process; it never restarts by itself |
| `POST /orgs/{id}/tokens` | Mints a token inside an organization, shown once: `subject`, `role`, `groups`, `scopes`, `ttl_hours` |
| `GET /orgs/{id}/usage` | What the organization holds now (spaces, documents, tokens), what today used, and its limits |
| `GET /usage?since=YYYY-MM-DD&org=` | Daily counts per organization, safe to read again |
| `GET /tenants` | The accounts people made by signing in: owner, organizations with plan and billing, members and invitations. A tenant's hidden root is marked `hidden` and `kind: root`, and `max_orgs` and `org_count` count only visible organizations |
| `GET /people/{uid}`, `DELETE /people/{uid}?purge=true` | What one person sees; delete them and their tenant (409 without `purge` while it holds spaces) |
| `GET /agents` | Agents by organization, with `registered`, the agent tokens issued there |
| `GET /intelligence`, `PUT /intelligence/features`, `PUT /intelligence/policies` | The operator's view of intelligence |
| `GET /modules/jobs/{id}`, `GET /modules/jobs?state=running` | Background module installs, started with `Prefer: respond-async` |

`GET /manifest` reports `adapter: 3`, with `people`, `org_billing`, `agents_registered`, `intelligence` and the intelligence feature names; adapter 2 control planes keep working. `PUT /orgs/{id}` also takes `billing`, kept when left out. Deleting an organization also removes its skills.

`PUT /orgs/{id}` changes only the fields it is given; a field that is left out keeps its value, and a new organization starts with defaults. A `plan` that is left out keeps the plan; an empty `{}` clears it. An organization the control plane makes is `managed`, so the console cannot change it. Organizations declared in `values.yaml` cannot be changed by the control plane.

## Plans

A plan is data the control plane pushes: `{id, name, limits, features, models}`. The `id` is any handle of lower case letters, digits and hyphens. The three built-in ids keep fixed names: `free` is Basic, `basic` is Standard and `pro` is Ultimate; an organization saved with a plan's old name (Free, Basic, Pro) reads the new one. Any other plan uses the `name` it sends. A new organization starts on the starter plan (Basic), and one saved without a plan reads its parent's. A limit that is left out is unlimited, and a limit or feature the gateway does not know is refused.

| Limit | Enforced when |
|---|---|
| `spaces` | a space is created |
| `tokens` | a token is issued |
| `documents` | a new document is ingested or uploaded; documents a connector syncs are counted but a sync is not stopped |
| `requests_per_minute` | any agent call, counted by each replica |
| `searches_per_day`, `context_tokens_per_day` | a search, an augment or a table question |
| `intelligence_calls_per_day` | an intelligence operation |
| `skills`, `skill_bytes` | a skill is created or a version published: how many skills, and how many bytes of skills, the organization holds |

| Feature | Meaning |
|---|---|
| `intelligence`, `memory` | `false` refuses those operations with `plan_required` |
| `connectors` | a list of connector types, or `*` |
| `skills` | `false` refuses the skills registry with `Skills are on the Standard plan and above.` A plan made before skills existed has them on for `basic` and `pro` |
| `intelligence_features` | Single intelligence features switched on or off for the plan's organizations. `playground_insights` stays on whatever `intelligence` says |

The number of organizations a person may create is not a plan limit: it is the tenant's setting `identity.sso.tenants.max_orgs` (3 by default), and the fourth is refused with `429 quota_exceeded`, "You can create up to 3 organizations.".
`models` maps a model kind to a name. It is stored and returned for the control plane and the console (`GET /models`). Routing a model per organization is not done by the gateway yet.

A limit that is reached answers `quota_exceeded` (HTTP 429, with `Retry-After`), and a feature the plan lacks answers `plan_required` (HTTP 402). Both name the limit or feature and the plan.

## Modules

While a control plane is connected, the console refuses to install, update or uninstall a module, and the control plane does it through `/modules`. The calls use the console's checks: `console_allow_install` must be on, and the module must be in the image's own marketplace index. A change that needs a restart waits until the control plane calls `POST /restart`. Every call is audited as `control.<operation>` with the module and version.

## Usage

Counts only, never content or queries: `requests`, `errors`, `searches`, `reads`, `writes`, `intelligence_calls`, `context_tokens` and, per organization and day, `intelligence_tokens` (the provider tokens intelligence used). They are buffered and written every `control.meter_flush` seconds, kept in PostgreSQL when it is used, and written per replica so replicas never overwrite each other. Daily caps are checked against every replica's last write, so with several replicas a cap can be passed slightly.

## The console on its own host

Set `control.console_host` to a host such as `console.example.com` and its `/` opens the console; the same build serves every host.
