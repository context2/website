---
title: Groups
description: Make groups of users, agents and other groups, and use them to decide who may read and write a space.
---

A group collects people, agents or other groups, so a space can grant access to all of them at once.

## Make a group

An organization's admin opens **Groups** under Security in the console and adds members by tab: **Users**, **Agents** and **Groups**.

| Limit | Value |
|---|---|
| Levels of sub-groups | 5 |
| Direct members in one group | 200 |
| Groups in one organization | 50 |

A group that would contain itself, directly or through its sub-groups, is refused. Every change to a group is recorded in the audit log.

## Use a group on a space

Pick the group in a space's read or write list. The list stores it as `group:<name>`, and every member of the group and of its sub-groups gets that access. The group belongs to the organization, so it never lets in anyone from another organization.

Deleting a group takes it off the spaces and groups that name it. It is refused when a space would be left with no reader.

## What a hosted organization can pick

On Context Gateway Cloud, a space's read and write lists offer the organization's own groups, users and registered agents, and **Everyone** (`*`). There is no free text and no `role:` grants, and the groups on an access token are only the organization's groups. A signed-in person always shows as `user:`, never `agent:`.

Self-hosted installs also accept typed grants. See [Identity and access](../core-concepts/identity-and-access.md).
