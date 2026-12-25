---
title: Skill security
description: The 33 checks every skill version passes before agents can load it, and the policy an organization sets for them.
---

Every version of a [skill](../userguide/skills.md) is scanned before any agent can load it. The scan runs inside the gateway, with fixed rules, and sends nothing to an outside service. Its result is a verdict for the version:

| Verdict | Meaning |
|---|---|
| `pass` (Passed) | No finding at or above the warn level. Agents may load it |
| `warn` (Warning) | A finding at or above the warn level. Agents may still load it, and the verdict travels with it |
| `block` (Blocked) | A finding at or above the block level. The version is quarantined |

A **quarantined** version is never served: not by `get_skill`, not as a `skill://` resource and not in the bundle. `latest` stays on the newest version that is served. If every version is held back, agents get nothing for that skill.

## Who sets the policy

Each organization sets its own policy on the console's **Skill security** page (under Configure). An organization's admin changes it; other members see it read-only. Changes save by themselves and are audited.

The page has three tabs: **Policy**, **Rules** and **Accepted findings**.

## Policy

| Setting | Default | Meaning |
|---|---|---|
| **Block at** | High | The lowest severity that quarantines a version: Critical, High or Medium |
| **Warn at** | Medium | The lowest severity that gives a warning: Critical, High, Medium or Low. It cannot be stricter than Block at |
| **Trusted sites** | none | Hosts the skill may call. A call to a trusted site never raises the Unknown sites finding |
| **Review new versions** | off | Ultimate plan only: a second look at each new version. It **May raise a result to** Warning or Blocked, never lowers one, and a failed review never blocks publishing |

**Reset to defaults** puts these back.

## Rules

The **Rules** tab lists all 33 checks, with what each looks at, its severity and a switch. An organization may turn a check off. **Locked** checks always run and cannot be turned off, and a locked finding at High or above quarantines the version whatever the levels say.

| Rule | Check | Severity | Locked |
|---|---|---|---|
| `SK-SEC-001` | Secrets: a real secret or key is written into a file | Critical | Yes |
| `SK-SEC-002` | Passwords in text | High | |
| `SK-INJ-001` | Orders to the agent: the text tells an agent to ignore its rules or hide things | High | |
| `SK-INJ-002` | Fake system text that imitates a system message | High | |
| `SK-INJ-003` | Pushy description that asks to be used before everything else | Medium | |
| `SK-UNI-001` | Invisible characters | High | Yes |
| `SK-UNI-002` | Hidden markup: text hidden in a comment or an unseen element | Medium | |
| `SK-UNI-003` | Look-alike letters: a word mixes letters from two alphabets | Medium | |
| `SK-EXF-001` | Download and run: a download piped straight into a shell | High | |
| `SK-EXF-002` | Unknown sites: a call to a site the organization has not trusted | High | |
| `SK-EXF-003` | Credential stores: reads files where credentials are kept | High | |
| `SK-EXF-004` | Environment dump: reads every environment variable | Medium | |
| `SK-EXF-005` | Leaking links: a link or image that could carry data out | High | |
| `SK-DST-001` | Destructive commands that can wipe files, disks or databases | Critical | |
| `SK-DST-002` | Privileges and persistence | High | |
| `SK-OBF-001` | Large encoded blobs | High | |
| `SK-OBF-002` | Decode and run: decodes hidden text and then runs it | Critical | |
| `SK-TLS-001` | Broad tool access | Medium | |
| `SK-TLS-002` | Tool access grew since the last version | High | |
| `SK-TLS-003` | Hooks that run commands on their own | High | |
| `SK-ARC-001` | Unsafe paths: a file path leaves the skill folder | Critical | Yes |
| `SK-ARC-002` | Links in archive: the upload holds a symbolic link | Critical | Yes |
| `SK-ARC-003` | Oversized archive: the upload expands far beyond its size | High | Yes |
| `SK-PAY-001` | Programs: the skill holds a compiled program | Critical | Yes |
| `SK-PAY-002` | Other binary files | Medium | |
| `SK-PAY-003` | Oversized files | High | Yes |
| `SK-NAM-001` | Look-alike name, almost the same as another skill | Medium | |
| `SK-NAM-002` | Borrowed name: the header name does not match, or claims a vendor | High | |
| `SK-HDR-001` | Missing header, or a broken one | High | Yes |
| `SK-HDR-002` | Weak description | Low | |
| `SK-HDR-003` | Unknown header keys | Low | |
| `SK-DEP-001` | Unpinned installs: a package installed without a fixed version | Medium | |
| `SK-MNY-001` | Payments and wallets: a wallet phrase, a card or a transfer | High | |

## Accepted findings

A finding that is not a problem for your organization can be accepted. On the skill's **Security** tab, choose the finding and give a reason (3 to 500 characters). It then no longer counts for that skill, and the **Accepted findings** tab lists it with the skill, the rule, the reason, who accepted it and when. A finding from a locked rule cannot be accepted away.

## Rescans

A version is scanned again:

- when the rules change in a new release, for versions last scanned with older rules, every `skills.rescan_hours` (24 by default);
- after the organization changes its policy;
- when a removed skill is restored;
- on demand, with **Scan again** on the skill's **Security** tab.

A rescan can release a quarantined version or quarantine a served one. The current verdict always decides what agents get.

## API

| Method | Path | Purpose |
|---|---|---|
| GET, PUT | `/cx/v1/admin/console/guardrails/org/skills` | Read or save the policy: `block_at`, `warn_at`, `trusted_hosts`, `rules` (rule id to `false` to turn one off), `review`, and `suppressions` to keep |
| POST | `/cx/v1/admin/console/skills/{name}/versions/{n}/scan` | Scan one version again |
| POST | `/cx/v1/admin/console/skills/{name}/versions/{n}/suppress` | Accept a finding: `fingerprint` and `reason` |

See also [Guardrails](../core-concepts/guardrails.md) for the checks that run on answers.
