---
title: Organization guardrails
description: Set an organization's request limits and the checks that run on its answers, within its plan.
---

On Context Gateway Cloud, each organization has its own guardrails. They apply only to that organization's own requests and content.

## Who can change them

An organization's admin edits them on the **Guardrails** page, which opens **Request limits** and **Content chain**. Members see the settings read-only. Every change is recorded in the audit log.

## Request limits

| Limit | Applies to |
|---|---|
| Requests per minute | The organization, and each agent |
| Tokens per day | Each agent |
| Tokens per answer | Each answer |
| Searches per day | The organization |
| Limits for one agent | A single registered agent |

Each limit can be set at or below the plan, which is shown beside every field. A value above the plan is refused with "Your plan allows up to N.".

## Content chain

The admin picks which checks run on answers, in what order and with which settings:

- personal data masking
- IP address masking
- hidden text and markup removal
- link safety, with trusted sites
- prompt injection check
- blocked terms
- length limit

Reorder the checks and choose which run, then **Save**, **Discard** or **Reset to defaults**.

## Always on

Secret masking, space and document access, and the boundary between organizations always run. They cannot be removed from the chain.

If a setting cannot run, the platform's own chain applies instead. Self-hosted installs keep their gateway-wide guardrails; see [Guardrails](../core-concepts/guardrails.md).
