---
title: Create a space and add documents
description: Make a space for a team or a topic, then fill it with uploaded files, folders and connected sources.
---

A **space** is a collection of documents with its own list of who may read it and who may change it. Make one space per team or topic, such as Support or Engineering. People search it in the Playground, and agents search it over the same connection, with the same permissions.

You need the Developer or Admin role to create a space.

## Create a space

1. Open **Spaces** in the sidebar and select **New space**.
2. Under **General**, enter a **Name**, such as `Support`. The **ID** is filled in from the name. It is used in links and by agents, and cannot change later.
3. Add a **Description**: one line on what the space holds. Agents read it to decide where to look.
4. Under **Access**, choose who may **Read** (search and read it) and who may **Write** (upload and change documents). Pick **Everyone (\*)**, groups, people or agents. See [Share a space](share-a-space.md).
5. Select **Create space**.

The space opens on its own page, with these tabs: **Documents**, **Files**, **Connectors**, **Guardrails**, **Versions**, **People** and **Access**.

## Upload files

1. Open the space and go to the **Files** tab.
2. Select **Upload**, or drag files onto the list.
3. To keep files in folders, select **New folder**, enter a **Folder name** and select **Create**. Open the folder before you upload.

Each file shows a **Status**: **Indexing** while it is being read, then **Indexed** when it can be found. A file type the gateway cannot read shows **Unsupported type**.

| Accepted | Limits |
|---|---|
| Markdown, plain text, CSV, HTML, PDF and Word (`.docx`) files | 10 MB per file, and up to 20 files at a time |

If the tab says **Uploads are off**, select **Turn on uploads**.

## Connect a source

A source keeps a space in step with a system your company already uses, such as a Git repository, a wiki or a website.

1. Open the space and go to the **Connectors** tab.
2. Select **Add connector** and choose a source, such as **GitHub**, **Confluence**, **Notion** or **Website**.
3. Fill in the fields the form asks for, such as the repository or the site address.
4. Select **Test connection**. If it works, select **Add connector**.

The space syncs in the background. The **Documents** tab then lists what was found, with the **Source** of each document.

:::note
On Context Gateway Cloud, the Basic and Standard plans include file uploads only. Other sources are on the Ultimate plan. Sources that need a saved password or token are not available on Context Gateway Cloud yet; the form says so.
:::

## Look at a document

Select a document on the **Documents** tab. Its page shows the **Content** and the **Passages** it was split into, which are what searches return. **Download** saves the original, and **Remove** deletes an uploaded document.

## Go back to an earlier version

Every sync that changes a space keeps a version. On the **Versions** tab, select **Roll back** on an earlier version to serve it again at once. The space is then pinned and syncs pause. Select **Resume syncs** when the source is fixed.

## Common problems

| Problem | What to do |
|---|---|
| **New space** is missing | Your role is Member. Ask an admin to make you a Developer |
| "Your plan allows up to N spaces." | Your organization has as many spaces as its plan allows. Remove one, or ask the owner to change the plan. See [Limits and plans](limits-and-plans.md) |
| A file stays **Unsupported type** | Save it as PDF, Word, Markdown or plain text, and upload it again |
| A file is refused | It is larger than 10 MB, or your organization holds as many documents as its plan allows |
| A document does not show up in searches | Wait until its status is **Indexed**. Then check that you may read the space, and that the document has no narrower access of its own |
| **Last sync failed** on a connected space | Open the **Connectors** tab, check the settings, then select **Reconnect** |
