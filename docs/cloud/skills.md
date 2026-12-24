---
title: Skills
description: A central registry of agent skills for each organization, with permissions, versions, security scanning and audit. Coming in Context Gateway 0.15.
---

:::info Coming in 0.15
Skills are planned for Context Gateway 0.15 and are not available yet. This page describes how they will work; details may change before the release.
:::

A skill is a set of instructions an agent follows for one kind of task, such as releasing a service or triaging an incident. The skills registry will give each organization one place to publish its skills, decide who may use them, and see which agents loaded which version.

## What a skill is

A skill will be a folder in the open Agent Skills format:

- a `SKILL.md` file with a name, a description and the instructions;
- optional reference files and scripts.

Publishing will check the `SKILL.md` header and refuse one that is not valid. The gateway will only serve a skill's text; it will never run a skill's scripts.

## How it will work

1. **Publish.** Admins and developers will publish a skill from the console, by uploading a folder, or from a Git repository. Each version will be numbered and hashed, and `latest` will be the default.
2. **Scan.** Each version will be checked before it is served (see [Safety](#safety)).
3. **Load over MCP, in steps.** An agent will list or search skills by name and description, fetch the instructions of the one it needs, and read a reference file only when it needs it. This keeps the content an agent receives small. Skills will come over the same MCP connection the agent already uses for documents.
4. **Audit.** Every load will be recorded in the audit log, so you can see which agent used which skill and version.

## Who can use a skill

Skills will use the same read and write lists as spaces: the organization's own [groups](groups.md), people and registered agents, or Everyone (`*`). Skills of one organization will never be visible to another.

## Plans

| Where | Skills |
|---|---|
| Basic | Not included |
| Standard | Included |
| Ultimate | Included, with intelligent features: a deeper security review, recommending skills for a task, spotting stale or duplicate skills, and improving descriptions |
| Self-hosted | On by default |

Plan prices do not change. See [Organizations and plans](organizations-and-plans.md).

## Safety

Skills from public sources can contain risky instructions, and agents tend to trust what a skill tells them. So every version will be scanned through the guardrails before it is served, with static checks for:

- secrets
- prompt-injection text
- hidden characters
- exfiltration patterns, such as links that would send data to another host
- destructive commands
- obfuscated content
- path tricks

Each version will get a **pass**, **warn** or **block** result, with the file, the line and a plain reason. A blocked version will never be served. Each organization will set its own scanning policy, next to its other [organization guardrails](organization-guardrails.md).
