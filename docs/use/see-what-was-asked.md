---
title: See what was asked
description: Use the Audit log to see who asked for what, and Traces to see what happened inside a request.
---

Every request to Context Gateway leaves a record: who made it, what kind of request it was, whether it worked, and which spaces and documents it touched. The content of documents and the words of questions are never kept.

## The Audit log

The **Audit log** (under Monitor) lists every request, newest first. You need the Admin role.

1. Open **Audit log**. The chart at the top shows **Requests over time**.
2. Choose a **Time range**, such as **Last 24 hours** or **Last 7 days**, and a **Time zone** (**Local** or **UTC**).
3. Filter by **Who**, **Operation**, **Status**, **Space** or **Document**. Select **Clear filters** to start again.
4. Select a row to open it. Its **Actions** menu can **Copy link**, **Copy request ID**, **Copy as JSON**, or **Open its trace**.

Each row shows the **Time**, **Who** (a person, or an agent, and the person it acted for), the **Operation**, such as a search or a document read, and the **Status**: **OK** or **ERROR**.

Select **Export** to download the records you filtered.

## Traces

**Traces** (under Monitor) show what happened inside each request, step by step. Developers and admins may open them.

1. Open **Traces** and pick a **Time range**: **1h**, **24h** or **7d**.
2. Filter by **Operation** or **Status** if you need to.
3. Select **Open trace** on a row. The **Timeline** shows each step and how long it took. Select a step to see its details.

On Context Gateway Cloud, you see only your own organization's traces, described in plain words.

## Common problems

| Problem | What to do |
|---|---|
| **Audit log** is not in your menu | It is for admins. Ask an admin of your organization |
| A request is missing | Check the time range and time zone, and clear the filters. A request refused before sign-in never reaches the audit log |
| A trace from earlier is gone | Traces keep only recent requests. The audit log keeps its records longer |
