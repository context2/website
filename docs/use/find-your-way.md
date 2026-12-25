---
title: Sign in and find your way
description: Sign in to the console, create or join an organization, and learn where each page sits in the menu.
---

The console is where people use Context Gateway in a browser. You search your company's documents, organize them into spaces, publish skills, connect assistants and see what was asked.

## Sign in

1. Open the console. On Context Gateway Cloud it is at [console.cxt2.xyz](https://console.cxt2.xyz). On a gateway your company runs, ask your administrator for the address.
2. You are sent to the sign-in page. Sign in with your email and password, or the company sign-in your administrator set up.
3. While the console starts, it shows a loading screen with the name Context Gateway.

The first time you sign in to Context Gateway Cloud, the console asks you to **Create your first organization**. Enter an **Organization name** and select **Create organization**. An organization holds your team's spaces, skills, agents and people. You can create up to 3.

If a colleague invited you, a notice under the top bar says so. Open it, then select **Accept** to join their organization, or **Decline**. See [Your profile and organizations](profile-and-organizations.md).

## The layout

- **The top bar** holds the organization switcher, the search button and the account menu with your initials.
- **The sidebar** lists the pages you may open, in groups.
- **Toasts** at the bottom right tell you whether an action worked, for example "Created a key for support-bot". They close by themselves.
- **Pages update by themselves.** When a colleague adds a document or changes a group, the page you are on refreshes. You never need to reload.

## The Overview

Admins open on the **Overview**: a greeting, a card with the organization and its plan, one search box and **Quick Links**. Type in the box to find spaces, skills, agents and pages. With the box empty it offers quick actions: **C** creates a space, **A** connects an agent, **S** starts a new skill and **G** gives someone access. Use the arrow keys to move, Enter to open and Esc to clear. **Quick Links** below it open **Create a space**, **Connect an agent**, **New skill**, **Give someone access**, **Open the playground** and **View audit log**, as far as your role allows.

To jump to a page or a space, press `Ctrl+K` (or `Cmd+K` on a Mac), or `/`, and type its name.

## The menu

Your role decides which pages you see. A page you cannot use is not in your menu.

| Group | Pages | What they are for |
|---|---|---|
| (top) | Overview, or Profile | Overview: one search box and Quick Links, for admins. Profile: who you are, for everyone else |
| Resources | Spaces, Skills, Graph | Your documents, the skills agents load, and a map of how documents link |
| Connections | Agents, Connect | The agents that use your spaces, and how to connect a new one with a key |
| Access control | Access, Groups, Users, Organizations | Who can read what, groups of people and agents, people who signed in, and your organizations |
| Configure | Guardrails, Skill security, Request limits | Checks on every answer, checks on every skill, and how much agents may ask for |
| Monitor | Audit log, Traces, Quality | Every request, what happened inside each one, and retrieval quality |
| Test | Playground | Search your spaces and see what comes back |
| System | Plugins, Models, Runtime, Intelligence | Gateway-wide settings, on a gateway your company runs |

Your own account is in the account menu at the top right: **Profile** opens the Account page, **Switch organization** moves you to another organization, and **Sign out** ends your session. The organization's owner also sees **Billing**.

On Context Gateway Cloud, the System pages, Users and Quality are not shown: the service runs them for you. **Request limits** appears only on Context Gateway Cloud.

## Roles in plain words

| Role | Can |
|---|---|
| Member | Search, use skills, and connect their own agents |
| Developer | Also create spaces, add documents, share spaces they may change, publish skills, and see every agent and trace |
| Admin | Also manage groups, people, guardrails, limits and the audit log |

A role decides what you may manage. It never opens a space by itself: a space is readable only by the people, groups and agents it is shared with. See [Share a space](share-a-space.md).

## Tables

Most pages show a table, such as the list of spaces or the audit log.

- Select a column header to sort by it. Select it again to reverse the order.
- Type in the search box above the table to filter its rows.
- Some rows have a small arrow at the start. Select it to open the row in place and see more, such as an app's addresses or who may use a skill.

## Common problems

| Problem | What to do |
|---|---|
| A page a colleague mentions is not in your menu | Your role does not include it. Ask an admin of your organization |
| The console keeps sending you back to sign in | Your session ended. Sign in again. If it repeats, clear the site's cookies |
| You see "Create your first organization" again | You have no organization: you deleted your last one, or you were removed from the one you had. Create one, or accept an invitation |
