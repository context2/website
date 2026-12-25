---
title: Organization guardrails
description: Set an organization's request limits and the checks that run on its answers, within its plan.
---

On Context Gateway Cloud, each organization has its own guardrails and request limits. They apply only to that organization's own requests and content. Both pages sit in the **Configure** group of the console menu.

## Who can change them

An organization's admin edits them. Members and developers see the settings read-only. Every change is recorded in the audit log.

## Guardrails

The **Guardrails** page shows what every answer passes, in order:

- **Always on**: space access, document access and the organization boundary. Nothing crosses to another organization, and each space opens only to whom it names. Secret masking also always runs. None of these can be turned off.
- **Content chain**: the checks your organization chose for every answer. Select **Edit chain** to change it.
- **Platform checks**: further checks that always run last.

On the content chain page, the admin picks which checks run, in what order and with which settings:

- personal data masking, choosing what to mask: email addresses, phone numbers, card numbers, bank account numbers and social security numbers;
- IP address masking;
- hidden text and markup removal;
- link safety, with trusted sites;
- prompt injection check;
- blocked terms;
- length limit.

Reorder the checks and switch them on or off, then save. **Reset to defaults** goes back to the standard checks. If a setting cannot run, the standard checks apply instead.

## Request limits

The **Request limits** page has a **Limits** tab and a **Usage** tab.

| Limit | Applies to |
|---|---|
| Requests per minute | The organization, and each agent |
| Tokens per day | Each agent |
| Tokens per answer | Each answer |
| Searches per day | The organization |

Each limit can be set at or below the plan, and the plan's value is shown with every field. A changed value saves by itself. A value above the plan is refused with "Your plan allows up to N.". A limit you set is marked **Custom**. **Reset to plan values** removes them all. The owner also sees **Upgrade plan**.

The **Usage** tab shows today's use against each limit. See [Plan and usage](plan-and-usage.md).

## Skill security

The **Skill security** page sets how strictly your organization's skills are checked before agents load them. See [Skill security](../administrator/skill-security.md).

Self-hosted installs keep their gateway-wide guardrails and limits instead; see [Guardrails](../core-concepts/guardrails.md) and [Limits](../administrator/limits.md).
