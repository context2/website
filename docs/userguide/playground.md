---
title: Playground and insights
description: Try a search as yourself or as an agent in the console, and read why the results were chosen.
---

The console's **Playground** (under Test) runs a search with the same pipeline, permissions and guardrails as an agent's call, and shows what comes back. For a non-technical walk-through, see [Ask questions in the Playground](../use/ask-in-the-playground.md).

## Who it runs as

- **Everyone** searches as themselves, with only what they may read. For people who are not admins, the search is the REST `POST /cx/v1/search` with their session, and `/cx/v1/me/playground` says what it can use.
- **Admins** see a **Run as** row: **Me, as signed in**, or any agent with a working token (or a grant in a space). With an agent chosen, **Acting for** picks a person, and the run sees only what that agent and that person may both read, with the groups and permissions of the agent's newest token. The row shows the groups the agent **Reads as**. A token whose permissions leave out search is refused, as it would be for the agent.

A run is audited as the person who ran it (`console_playground_search`, `console_playground_ask`) and is never charged to the agent's rate limit or token quota.

## Search

The **Search** panel takes the same options as the `search` operation: **Spaces** (default **All readable spaces**), the mode (**Best mode**, or one of `capabilities.search.modes`) and the number of results (5, 10, 20 or 50). Each result shows its title, space, match score, flags, the passage with the query words highlighted, the document id and the source link.

## Insights

For admins, who search through `/cx/v1/admin/console/playground/search`, an **Insights** panel under the results explains the search:

| Part | What it shows |
|---|---|
| **Routed to** | Each space the question was routed to, with the reason and a **Searched** badge where it was searched |
| **Decisions** | Each check, such as whether the passages hold enough evidence and whether the request looks risky, with a confidence of High, Medium or Low |
| Held back | How many passages access rules kept from this caller. Their content is never shown |

Insights are on for every plan, with no daily cap. When intelligence is off, or its provider cannot answer, the panel uses the built-in rules and is titled **Basic insights**. If even that fails, it says "Insights could not be read for this search." An administrator can switch the feature off (`playground_insights`); the panel then says "Insights are switched off."

## Ask

On a self-hosted gateway with a language model set up on the **Models** page, the Playground has a second tab, **Ask**. It sends the conversation to the model with what `augment` would add for that caller: context from the spaces they may read, and their memories. Each answer shows its sources and the exact **Prompt sent to the model**, and the request can be copied as cURL for `/v1/chat/completions`. The model, instructions, temperature, maximum tokens, knowledge, memories and number of sources are set on the **Models** page.

On Context Gateway Cloud the Ask tab is not offered, and `POST /cx/v1/admin/console/playground/ask` and `POST /cx/v1/me/ask` answer 404.

## API

| Method | Path | Who |
|---|---|---|
| GET | `/cx/v1/admin/console/playground` | Admins: the agents and models the Playground can use |
| POST | `/cx/v1/admin/console/playground/search`, `/playground/ask` | Admins: search or ask, optionally as an agent and for a user |
| GET | `/cx/v1/me/playground` | Everyone signed in: what their own Playground can use |
| POST | `/cx/v1/me/ask` | Everyone signed in: ask as themselves, self-hosted only |
