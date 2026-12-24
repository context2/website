---
title: Organization guardrails
description: Set an organization's request limits and the checks that run on its answers, within its plan.
---

On Context Gateway Cloud, each organization has its own guardrails. They apply only to that organization's own requests and content.

## Where they are

For a hosted organization, the console's **Controls** group holds two pages: **Guardrails**, with what always runs and the content chain, and **Request Limits**. An organization's admin changes them; members see them read-only and are asked to contact an admin. Every change is recorded in the audit log.

## Request limits

The **Request Limits** page has two tabs. **Limits** is the form, and **Usage** shows today's use against each limit.

| Limit | Applies to |
|---|---|
| Requests per minute | The whole organization |
| Requests per minute per agent | Each agent on its own |
| Tokens per day per agent | The content each agent receives in a day |
| Tokens per answer | The most content in one answer |
| Searches per day | The whole organization |

A changed value saves by itself; there is no save button. Each limit can be set at or below the plan, which is shown beside the field, and a value above it is refused with "Your plan allows up to N.". **Reset** returns every limit to the plan's value.

## Content chain

On the **Guardrails** page, the admin picks which checks run on answers, in what order and with which settings:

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
