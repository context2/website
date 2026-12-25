---
title: Ask questions in the Playground
description: Search your spaces in the Playground, read the passages and their sources, and see where the question was routed.
---

The **Playground** is where you ask a question and see what Context Gateway finds, with only what you may read. Agents get the same passages when they ask the same question with the same permissions, so it is also the place to check what an assistant will see.

## Ask a question

1. Open **Playground** in the sidebar (under Test).
2. Type a question in the search box, such as `How do I roll back a deployment?`. Or select one of the **Try** examples.
3. Select **Search**, or press Enter.

To narrow the search, use the controls under the box:

| Control | What it does |
|---|---|
| **Spaces** | Search only the spaces you pick. The default is **All readable spaces** |
| **Best mode** | How to match: the best available, or a single kind of search |
| **10 results** | How many passages to return: 5, 10, 20 or 50 |

## Read the results

The **Results** list shows the passages that best match, with the number found and the time taken.

Each result shows:

- the document's title, and the space it comes from;
- a **match score**: higher is a closer match, compared only with the other results of this search;
- the start of the passage, with your words highlighted. Select **Show more** to read all of it;
- the document's ID and a link to the original, when the source has one.

A result may carry a warning badge, such as **secret redacted**. It means a check changed or flagged the text before it was shown. See [Guardrails](../core-concepts/guardrails.md).

If nothing matches, the page says **No readable matches**. Try other words or other spaces.

## Read the insights

Admins see **Insights** under the results. They explain why these results were chosen:

- **Routed to**: which spaces the question was sent to, and why. **Searched** marks the spaces that were searched.
- **Decisions**: each check that was made, with how confident it was (**High**, **Medium** or **Low**).
- **Held back**: how many passages access rules kept from you. These are passages you may not read. Their content is never shown.

Select **Hide** to fold the insights away. Insights are on every plan. When the full insights cannot answer, the panel is titled **Basic insights** and uses simpler rules.

## Ask as an agent

Admins see a **Run as** row above the search. Choose an agent to search with that agent's permissions, and optionally a person under **Acting for**. The row shows the groups the agent **Reads as**. Use it to check what an assistant will see before you give it to people.

## Ask for an answer

On a gateway your company runs, the Playground may also have an **Ask** tab. It writes an answer with a language model and lists the sources it used. This tab is not offered on Context Gateway Cloud.

## Common problems

| Problem | What to do |
|---|---|
| **No readable matches** for a document you know exists | You may not be able to read its space. Open **Profile** in the sidebar to see the spaces you can use, or ask whoever looks after the space |
| Fewer results than expected, and Insights say passages were held back | Access rules hid them from you. Ask for access to the space |
| A search is refused with a message about a limit | Your organization reached its searches for today, or its requests for this minute. See [Limits and plans](limits-and-plans.md) |
