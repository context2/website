---
title: Playground and insights
description: Try a search as yourself or as an agent in the console, and read why the results were chosen.
---

The console's **Playground** (under Test) runs a search with the same pipeline, permissions and guardrails as an agent's call, and shows what comes back. For a non-technical walk-through, see [Search in the Playground](../use/search-in-the-playground.md). The Playground is a search page: it returns passages with their sources and does not write answers.

## Who it runs as

- **Everyone** searches as themselves, with only what they may read. For people who are not admins, the search is the REST `POST /cx/v1/search` with their session.
- **Admins** see a **Run as** row: **Me, as signed in**, or any agent with a working token (or a grant in a space). With an agent chosen, **Acting for** picks a person, and the run sees only what that agent and that person may both read, with the groups and permissions of the agent's newest token. The row shows the groups the agent **Reads as**. A token whose permissions leave out search is refused, as it would be for the agent.

A run is audited as the person who ran it (`console_playground_search`) and is never charged to the agent's rate limit or token quota.

## Search

The **Search** panel takes the query, **Spaces** (default **All readable spaces**) and the number of results (5, 10, 20 or 50). The search chooses its own method. Each result shows its title, space, match score, flags, the passage with the query words highlighted, the document id and the source link.

## Insights

For admins, who search through `/cx/v1/admin/console/playground/search`, an **Insights** panel under the results explains the search:

| Part | What it shows |
|---|---|
| **Routed to** | Each space the question was routed to, with the reason and a **Searched** badge where it was searched |
| **Decisions** | Each check, such as whether the passages hold enough evidence and whether the request looks risky, with a confidence of High, Medium or Low |
| Held back | How many passages access rules kept from this caller. Their content is never shown |

Insights are on for every plan, with no daily cap. When intelligence is off, or its provider cannot answer, the panel uses the built-in rules and is titled **Basic insights**. If even that fails, it says "Insights could not be read for this search." An administrator can switch the feature off (`playground_insights`); the panel then says "Insights are switched off."

## API

| Method | Path | Who |
|---|---|---|
| GET | `/cx/v1/admin/console/playground` | Admins: the agents the Playground can run as |
| POST | `/cx/v1/admin/console/playground/search` | Admins: search, optionally as an agent and for a user |
