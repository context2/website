---
title: Skills
description: A central registry of agent skills for each organization, with permissions, versions, security scanning, audit and usage.
---

A skill is a set of instructions an agent follows for one kind of task, such as releasing a service or triaging an incident. The skills registry gives each organization one place to publish its skills, decide who may use them, scan every version, and see which agents loaded which one.

## What a skill is

A skill is a folder in the open Agent Skills format:

- a `SKILL.md` file with a name, a description and the instructions;
- optional reference files and scripts.

The header is checked against the Agent Skills format when you publish, and the gateway only serves a skill's text: it never runs a skill's scripts.

## Publish a skill

Developers and admins publish from the console as text (a `SKILL.md`), a folder, a zip, or a GitHub or GitLab folder, up to 50 skills in one go. Files and archives are checked before anything is stored, and publishing the same content again makes no new version.

- Versions are immutable and numbered, and each carries a digest.
- `latest` is the newest version that may be served. A rollback pins an older version until the next publish.
- An admin can delete, restore and purge a skill.

## Who may use a skill

Access follows the same grants as spaces: Everyone, or the organization's own [groups](groups.md), people and registered agents.

| To | You need |
|---|---|
| Load a skill | A read grant |
| Publish a version | The developer or admin role and a write grant |
| Delete, restore or purge | The admin role |

A skill of one organization is never visible to another.

## Load skills over MCP

Agents load skills over the MCP connection they already use, in steps, so they only receive what they need:

| Tool | What it returns |
|---|---|
| `list_skills` | The name and description of each skill you may use, a page at a time |
| `search_skills` | Ranked skills for a task, described in plain words |
| `get_skill` | One skill's instructions, its file list and its security verdict |
| `read_skill_file` | One reference file, when the agent needs it |
| `sync_skills` | A lock list of versions and a link to one zip of them, for a local skills folder |

Skills are also offered as `skill://` resources and through the `use_skill` prompt, which loads a skill by name for the agent to follow. For agents that read skills from a folder, `/cx/v1/skills/bundle` returns one zip with a lock file, and `cx skills sync <folder>` mirrors your skills into a local folder and rewrites only what changed. See [MCP](../userguide/mcp.md).

## Usage

Every load is recorded in the audit log, and the console shows which agents loaded which skill and how often. Skill pages update by themselves; see [Live updates](live-updates.md).

## Security scanning

Skills from public sources can contain risky instructions, and agents tend to follow what a skill tells them. So every version is scanned through the guardrails when it is published, imported, uploaded or updated. The scan is static, with 33 rules for:

- secrets and passwords
- prompt-injection text and fake system messages
- hidden characters, hidden markup and look-alike letters
- exfiltration: downloads piped into a shell, sites you have not trusted, credential stores, leaking links
- destructive commands, raised privileges and persistence
- obfuscated content, such as large encoded blobs or text decoded and then run
- path tricks, links and oversized archives in uploads
- wider tool access than the previous version, and hooks that run commands
- borrowed names, look-alike names and descriptions that push to be used first

Each version gets a **pass**, **warn** or **block** result, and each finding names the file, the line and a plain reason. A blocked version is quarantined and never served.

Each organization sets its own policy: the level that blocks (high by default) and the level that warns (medium by default), trusted hosts, which rules run, and suppressions for single findings, each one audited. Some rules are locked and always run. Results are decided again when the policy changes, and every version is rescanned when the rules are updated.

:::caution
No findings is not proof of safety. The scan catches known patterns. Review a skill from a source you do not know before your agents use it.
:::

## Plans

| Where | Skills | Skill storage |
|---|---|---|
| Basic | Not included. The console and the MCP tools say `Skills are on the Standard plan and above.` | |
| Standard | Up to 50 | 200 MB |
| Ultimate | Up to 500 | 2 GB |
| Open source and self-hosted | On by default, no limits | |

Ultimate adds smart features for skills:

- **Deep security review**, which can only raise a version's verdict, never lower it.
- **Skill recommendation** for a task.
- **Quality review**: stale, duplicate and overlapping skills.
- **Description improvement**, so agents pick the right skill.

See [Organizations and plans](organizations-and-plans.md).
