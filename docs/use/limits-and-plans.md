---
title: Limits and plans
description: What each plan includes, how to see what your organization has used, and what happens at a limit.
---

On Context Gateway Cloud, every organization has its own plan: **Basic**, **Standard** or **Ultimate**. The plan sets how much the organization may hold and use. One busy organization never uses up another's allowance. A gateway your company runs itself has no plans and no plan limits.

## The plans

| | Basic | Standard | Ultimate |
|---|---|---|---|
| Price a month | $0 | $49 | $399, plus $0.20 per 1,000 searches |
| Spaces | 1 | 3 | 50 |
| Documents | 200 | 2,000 | 100,000 |
| Searches a day | 200 | 2,000 | 100,000 |
| Tokens a day (text returned to agents) | 50,000 | 500,000 | 20,000,000 |
| Requests a minute | 30 | 60 | 600 |
| Access tokens (keys) | 3 | 10 | 200 |
| Skills | No | 50 skills, 200 MB | 500 skills, 2 GB |
| Sources | File uploads | File uploads | Every connector |
| Playground insights | Yes | Yes | Yes |
| Intelligence | No | No | Yes, 5,000 calls a day |

Intelligence covers features that make extra decisions, such as the skill suggestions and the skill health check on the Ultimate plan.

## See what you have used

Open **Request limits** in the sidebar (under Configure).

- The **Limits** tab shows each limit in force. A limit is marked **Custom** when your organization set it lower than the plan.
- The **Usage** tab shows today's use against each limit, as figures: the amount used, of the limit.
- When a figure gets close, a **Near limit** badge appears beside it. At the limit, the badge reads **Limit reached**.
- The owner sees an **Upgrade plan** link. Everyone else is told whom to ask.

The figures update by themselves as your agents work.

## Set lower limits

An admin can set limits below the plan, to keep one agent from using the whole allowance:

| Limit | Applies to |
|---|---|
| Requests per minute | The organization, and each agent |
| Tokens per day | Each agent |
| Tokens per answer | Each answer |
| Searches per day | The organization |

Change a value on the **Limits** tab. It saves by itself. A value above the plan is refused with "Your plan allows up to N.". **Reset to plan values** removes your own limits. Members see the limits but cannot change them. See [Organization guardrails](../cloud/organization-guardrails.md).

## What happens at a limit

- **A daily limit**, such as searches a day: requests of that kind are refused until the next day, or until the plan changes.
- **Requests a minute**: requests are refused for a short time. Agents are told how many seconds to wait.
- **Something you hold**, such as spaces, documents, keys or skill storage: adding one more is refused with a message such as "Your plan allows up to 3 spaces.". What you already have keeps working.
- **A feature not on your plan**: the console says which plan has it, such as "Skills are on the Standard plan and above."

## Change the plan

Only the organization's owner changes its plan:

1. Select **Upgrade plan** on the **Request limits** page or on the organization's page. Or open the account menu and select **Billing**.
2. The account pages at [control.cxt2.xyz](https://control.cxt2.xyz) open. Pick the organization and the plan, and pay by card.

See [Billing and your account](../cloud/billing.md). Moving an organization back to Basic ends its paid plan.

## Common problems

| Problem | What to do |
|---|---|
| A limit is reached every afternoon | Look at the **Usage** tab and the [Audit log](see-what-was-asked.md) to see which agent uses the most. Set a lower limit for it, or ask the owner to change the plan |
| You do not see **Upgrade plan** | Only the owner of the organization manages its plan. The page names whom to ask |
| A paid plan did not apply | The plan changes after payment. Select **Refresh** on the organization in the account pages, then check again |
