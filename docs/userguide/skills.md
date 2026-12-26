---
title: Skills
description: The skills registry - publish skill folders once in the console, version and scan them, and let agents find and load them over the MCP connection they already use.
---

The skills registry holds an organization's skills: folders of instructions, with a `SKILL.md` file at the top, in the Agent Skills format. A skill is published once, and every agent loads it over the MCP connection it already uses, with the same access rules as spaces. For the console steps, see [Publish and share a skill](../use/publish-a-skill.md).

The registry is on by default (`skills.enabled: true`). On Context Gateway Cloud it needs the Standard or Ultimate plan; a self-hosted gateway has no plan and no skill limits.

## What a skill is

```text
expense-report/
  SKILL.md
  form-template.md
  scripts/check_total.py
```

`SKILL.md` starts with a YAML header, then the instructions:

```markdown
---
name: expense-report
description: Fill in and check an expense report. Use when someone asks to file or review expenses.
allowed-tools: Read Write
---

Follow these steps...
```

| Header key | Rule |
|---|---|
| `name` | Required. Lowercase letters, digits and single hyphens, 1 to 64 characters |
| `description` | Required. Up to 1,024 characters |
| `license`, `compatibility` | Optional. Up to 500 characters each |
| `allowed-tools` | Optional. A space-separated string or a list, up to 1,024 characters |
| `metadata` | Optional. Names and plain values; `version` is kept here as an alias |

Other keys are kept, and the scan notes them. A header that is missing or not valid YAML is refused.

| Bound | Value |
|---|---|
| `SKILL.md` | 64 KiB |
| One file | `skills.max_file_bytes`, 1 MiB by default |
| One version, all files | `skills.max_version_bytes`, 8 MiB by default |
| Files in a version | 200, at most 8 folders deep, paths up to 255 characters |
| Skills in one import | 50 |

Zip archives are checked before anything is stored: paths that leave the folder, symbolic links and archives that expand more than 100 times are refused.

## Versions

A skill is a list of immutable numbered versions (1, 2, 3 and so on), each with a digest of its files.

- `latest` is the newest version that is served. A quarantined version is never served.
- Publishing the same content again makes no new version.
- A **rollback** pins an older version: agents get it until the next publish or a **resume**.
- Removing a skill withdraws every version. An admin can restore it, and its versions are scanned again against the current policy. A purge deletes it for good.

## Security scan

Every version passes 33 fixed checks before an agent can load it: secrets, hidden text, orders to agents, risky commands, encoded payloads, programs, look-alike names, tool access and more. A blocked version is quarantined. Each organization sets its block and warn levels, trusted sites, checks it turns off and accepted findings. See [Skill security](../administrator/skill-security.md).

## Who may use a skill

Access follows the same grants as spaces: `*` (everyone in the organization), `group:<name>`, `user:<name>` and `agent:<name>`. A hosted organization names only its own groups, people and agents.

| Action | Needs |
|---|---|
| Load a skill | A grant in its `read` list |
| Publish a new version | The developer or admin role, plus a grant in its `write` list |
| Create a skill | The developer or admin role |
| Remove, restore or purge | The admin role |

Another organization never sees a skill, not even its name.

## How agents find and load skills

Skills are served only over MCP. There is nothing to install and no files to copy to a computer: an agent connected to the gateway finds the skills it may load through the connection it already uses.

When an agent connects, the server's greeting (the MCP `instructions`) lists the skills that caller may load, each with a one-line description, up to 50 skills and about 4,000 characters, then `more: call list_skills`. It also tells the agent to call `get_skill` before a task that a skill covers. Two limits to know:

- A client that ignores the server's instructions, or does not show them to its model, does not see the list. It can still call `list_skills` and `search_skills`.
- The list is fixed when the agent connects, so a skill published later appears after the next reconnect.

With the registry on, the MCP server offers these tools, resources and a prompt. `list_skills` and `search_skills` need `cx:search`; loading a skill and reading its files need `cx:read`. Each lists or returns only skills the caller may load.

| Tool | Arguments | Returns |
|---|---|---|
| `list_skills` | `cursor`, `limit` (1 to 100, default 50) | Names and descriptions, and `next_cursor` |
| `search_skills` | `query`, `top_k` (1 to 20, default 5) | Ranked skills with a score |
| `get_skill` | `name`, `version` | The instructions, the file list with each file's `skill://` address, and the security verdict |
| `read_skill_file` | `name`, `path`, `version` | One file: text, or base64 for a file that is not text |
| `recommend_skills` | `task`, `top_k` (1 to 5, default 3) | Ultimate plan only: up to five skills with a confidence and an outcome (`accepted`, `low_confidence` or `no_match`) |

| Resource or prompt | What it is |
|---|---|
| `skill://index` | Every file of every skill you may load, with its address, digest and size (JSON) |
| `skill://{org}/{name}/SKILL.md` | The instructions of a skill, for every skill you may load |
| `skill://{org}/{name}/{path}` | One file of a skill |
| Prompt `use_skill` (`name`) | Loads the skill and tells the agent to follow it, with its file list |

An agent typically calls `list_skills` or `search_skills` at the start of a task, then `get_skill`, then `read_skill_file` only for files the instructions point to. A new version is served to every agent at once; nobody has to update a copy.

## Usage and audit

Every load (`get_skill`, `read_skill_file`, the `use_skill` prompt and `skill://` reads) is written to the audit log, and the console shows which agents loaded which skill and how often. Live updates carry a `skills` topic, so the Skills pages refresh when a skill changes.

## Plans

| Plan | Skills | Skill storage |
|---|---|---|
| Basic | Not included: `Skills are on the Standard plan and above.` | |
| Standard | 50 | 200 MB |
| Ultimate | 500 | 2 GB |

Over a limit, a publish is refused with `quota_exceeded`, for example "Your plan allows up to 200 MB of skills.".

Four features are Ultimate only, and count against the organization's daily intelligence calls: the security review of each new version, skill suggestions (the console's **Try a task** and `recommend_skills`), the skill health check (near copies, stale skills, vague descriptions, unused skills and skills that may disagree), and the description helper. On lower plans they answer with a plain message.

## Console API

Under `/cx/v1/admin/console`. `POST /skills` and `POST /skills/{name}/versions` accept an `Idempotency-Key` header.

| Method | Path | Purpose |
|---|---|---|
| GET | `/skills` | List skills (`q`, `state`: `active` or `deleted`) |
| GET | `/skills/usage` | Loads per skill, version and agent (`days`, 1 to 365, default 30) |
| POST | `/skills` | Create a skill: `name`, `read` (default `["*"]`), `write`, and one of `skill_md` (the text), `files` (`path` and base64 `data`) or `zip` (base64) |
| POST | `/skills/import` | Import from Git: `kind` (`github` or `gitlab`), `repo`, `ref` (default `main`), `path`, `names`, `read` |
| GET, DELETE | `/skills/{name}` | Read a skill, or remove it (`purge=true` deletes it for good) |
| POST | `/skills/{name}/versions` | Publish a version: the same content fields, and optional `based_on` |
| GET | `/skills/{name}/versions/{n}` | One version, with its scan |
| GET | `/skills/{name}/versions/{n}/files/{path}` | One file of a version |
| POST | `/skills/{name}/rollback` | Pin `version` |
| POST | `/skills/{name}/resume` | Serve the newest version again |
| PUT | `/skills/{name}/access` | Change `read` and `write` |
| POST | `/skills/{name}/restore` | Restore a removed skill |
| POST | `/skills/quality`, `/skills/recommend`, `/skills/{name}/review`, `/skills/{name}/describe` | The Ultimate features |

For example, publishing a one-file skill:

```bash
curl -s https://contextgw.example.com/cx/v1/admin/console/skills \
  -H "Authorization: Bearer $ADMIN_TOKEN" -H 'content-type: application/json' \
  -d '{"name": "expense-report", "read": ["group:finance"],
       "skill_md": "---\nname: expense-report\ndescription: Fill in an expense report. Use when asked to file expenses.\n---\n\nAsk for the receipt first."}'
```

## Keep a local skills folder in sync

When an assistant is asked to list skills, it may answer with the skills on the computer instead of the ones the gateway serves. The `list_skills` tool says it returns the organization's skills, and the gateway's greeting names them, but a local folder removes the doubt: it holds the same skills the key may load.

```bash
export CONTEXTGW_URL=https://contextgw.example.com/mcp
export CONTEXTGW_TOKEN=cxt_...
cx skills sync --folder ~/.claude/skills --watch
```

The command downloads every skill the key may load, writes only the files that are new or changed, and with `--watch` stays connected and checks every 30 seconds (`--every`). A skill that is edited is rewritten, and a skill that is deleted, or that the key may no longer read, is removed from the folder. Only files the command wrote are removed, so skills of your own in the same folder are left alone. Run it once without `--watch` to sync and exit.

## Settings

```yaml
skills:
  enabled: true              # serve the skills tools, resources and routes
  max_file_bytes: 1048576    # largest file in a skill version
  max_version_bytes: 8388608 # largest skill version, all files together
  rescan_hours: 24           # hours between checks for skills last scanned with older rules
```
