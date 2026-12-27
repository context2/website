---
title: Organizations and plans
description: How a Context Gateway Cloud account holds up to three organizations, each with its own plan, and who manages billing.
---

Context Gateway Cloud is the hosted service: CXT2 runs Context Gateway for you, and you use it from the console at [console.cxt2.xyz](https://console.cxt2.xyz). The person who signs up owns an **account**. The account is never shown as an organization of its own: it holds the organizations you create, and nothing else.

## Your organizations

- Until you have an organization, the console opens on onboarding, whose first step is **Create your first organization**.
- A new organization starts on the Basic plan.
- You can create up to 3 organizations. A fourth is refused with "You can create up to 3 organizations.".
- Each organization keeps its own spaces, documents, skills, tokens, agents, memories, groups and audit records, apart from every other.
- You can make one organization your default. It opens when you sign in.
- If you delete your last organization, the console opens on onboarding again.

## One plan for each organization

Every organization has its own plan: Basic, Standard or Ultimate. The limits apply to that organization only, so one busy organization never uses up another's allowance.

| | Basic | Standard | Ultimate |
|---|---|---|---|
| Price a month | $0 | $49 | $399, plus $0.20 per 1,000 searches |
| Spaces | 1 | 3 | 50 |
| Documents | 200 | 2,000 | 100,000 |
| Searches a day | 200 | 2,000 | 100,000 |
| Tokens a day | 50,000 | 500,000 | 20,000,000 |
| Requests a minute | 30 | 60 | 600 |
| Access tokens | 3 | 10 | 200 |
| Skills held | 10 | 50 | 500 |
| Skill storage | 50 MB | 200 MB | 2 GB |
| Connectors | File uploads | File uploads | Every connector |
| Playground insights | Yes | Yes | Yes |
| Intelligence | No | Yes, 500 calls a day | Yes, 5,000 calls a day |

Tokens a day counts the text returned to agents and the Playground. Skill suggestions, the skill health check and the description helper are on every plan. The skill security review is on Ultimate.

A request over a limit is refused with `quota_exceeded` (HTTP 429, with `Retry-After`), and a feature the plan does not include with `plan_required` (HTTP 402). Both name the limit or feature and the plan, for example "Your plan allows up to 3 spaces." or "Skills are on the Standard plan and above.". See [Plan and usage](plan-and-usage.md) for what each organization has used.

## Members

- An admin of an organization invites people by email, as a member, a developer or an admin. One invitation can go to several addresses. It lasts 14 days, and only a verified email can accept it.
- People who accept join that organization. They keep their own account, and never pay for the organization they joined.
- An admin can remove a member, which ends their console sessions in that organization. A member can also leave.

See [Your profile and organizations](../use/profile-and-organizations.md) for the steps.

## Billing

Only the account owner manages billing, in the account pages at [control.cxt2.xyz](https://control.cxt2.xyz/account). There the owner picks an organization, chooses its plan, manages the card and reads its invoices. Members see the organization's plan, usage and members, read-only, and a line naming the owner to ask. Moving an organization back to Basic ends its paid plan. See [Billing and your account](billing.md).

## What the service looks after

- Traffic to the console and the API uses HTTPS.
- The boundary between organizations is enforced on every request.
- Secret masking always runs on answers, and skills are checked before agents can load them.
- Every request is recorded in your organization's audit log, without its content.
