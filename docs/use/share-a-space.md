---
title: Share a space
description: Give colleagues, groups and agents access to a space, and understand who can read what.
---

A space is private until you share it. Sharing decides who can search it in the Playground and which agents can read it on someone's behalf. People and agents follow the same rules.

## Who can read what

- **Read** lets someone search and read the space.
- **Write** (shown as **Can edit** on the People tab) also lets them upload, change and remove documents. A writer must also be a reader.
- **Everyone (\*)** means every person and agent in your organization. Nobody outside your organization ever sees your spaces.
- **A group** shares the space with every member of the group, and of the groups inside it.
- **An agent acting for a person** sees only what both the agent and that person may read. An assistant can never show someone a document they could not open themselves.
- A single document can be narrower than its space, for example a page whose source restricts it to a few people. Then only those people find it.
- Roles do not open spaces, with one exception: an admin can read every space and document in their organization, so they can look after it. Results an admin reaches only this way are marked, and the audit log records it. Keys made on the Connect page never have the admin role, so agents never get this exception.

## Share with one person

1. Open the space and go to the **People** tab.
2. Under **Person**, choose a colleague.
3. Under **Access**, choose **Can read** or **Can edit**.
4. Select **Give access**.

To take access away, open the row's **Actions** menu and select **Remove**. Groups and agents that have access are listed under **Other access**.

## Share with a group

Sharing with a group is easier to keep up than adding people one by one. When someone joins the team, add them to the group and they get every space the group has.

1. Open **Groups** in the sidebar (under Access control). You need the Admin role.
2. Select **Create group**. Enter a **Name**, such as `support`, and a **Description**.
3. Under **Members**, add people on the **Users** tab, agents on the **Agents** tab and other groups on the **Groups** tab. Select **Add** for each.
4. Open the space, select **Edit**, and add the group under **Read** or **Write**. Select **Save**.

A group can hold up to 200 direct members and other groups up to 5 levels deep. An organization can have 50 groups.

## Check who can read a document

Admins can open **Access** in the sidebar. Choose a **Document** (or a **Skill**), an **Agent** and optionally a person under **Acting for**, then select **Check access**. The **Result** shows whether that caller can read it, and which rule decided: the space rules, the read rules or the document's own list.

To see the spaces you can use yourself, open **Profile** at the top of the sidebar (shown to everyone who is not an admin). The **Spaces you can use** table lists each space with **Read**, and **Write** where you may change it.

## Common problems

| Problem | What to do |
|---|---|
| A colleague cannot find a space you shared | Check the **People** tab and the space's **Access** tab. If you shared it with a group, check that they are a member of it |
| An assistant finds nothing for a colleague, but the colleague can search the space | The agent itself also needs read access. Add the agent, or a group it belongs to, to the space |
| You cannot delete a group | A space would be left with no reader. Give the space another reader first |
| The person you want is not in the list | They have not joined your organization yet. Invite them first. See [Your profile and organizations](profile-and-organizations.md) |
