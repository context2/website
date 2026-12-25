---
title: Connect an assistant or agent
description: Connect a desktop assistant by signing in, or give an agent a key, from the Connect page.
---

An assistant or agent reads your spaces and skills through Context Gateway, with the same permissions people have. There are two ways to connect one, and the **Connect** page walks you through both.

| Way | Use it for | What the assistant gets |
|---|---|---|
| **Sign in, no key** | A desktop assistant you use yourself, such as Claude, Cursor or VS Code | You sign in once, and the assistant acts as you: it sees only what you may read |
| **Uses your key** | An agent, a script or a shared bot that runs without a person signing in | A key you create, with its own name and access |

## Connect an app that signs in

1. Open **Connect** in the sidebar (under Applications).
2. Select **Connect without a key**. The page goes to **Choose a client**, with **Claude and sign-in apps** selected. Select **Next**.
3. Copy the address shown. It ends in `/mcp`.
4. Pick your app (**Claude**, **Cursor** or **VS Code**) and follow the steps shown. For example, in Claude: open Settings, Connectors, add a custom connector, and paste the address.
5. Sign in when the app asks. A consent screen shows which app is asking and what it may do. Choose what to allow and confirm.

The app then appears on your **Account** page (open the account menu at the top right and select **Profile**), on the **Access** tab under **My apps**. Select **Remove app** there to stop it at once. Developers and admins also see every app people signed in through on the **Apps** page.

## Create a key for an agent

1. Open **Connect**. Step 1 is **Create a key**.
2. Enter an **Agent name**, such as `support-bot`. Spaces show this name in their access lists.
3. Under **Access**, choose what the key may do:

   | Access | Allows |
   |---|---|
   | **Read only** | Search and read what its groups share |
   | **Read and write** | Also add documents and keep memories |
   | **Builder** | Also create spaces and connect sources |
   | **Everything** | Every permission, short of being an admin |

4. Optionally open **More options** to set **Groups**, when the key **Expires after**, the **Key request rate**, single **Permissions**, and limits on how much the agent may use. Admins can also choose a person under **Acts for user**: the agent then sees only what both it and that person may read.
5. Select **Create key**.
6. Copy the key. It is shown once. If you try to leave before copying it, the console asks first.
7. Under **Choose a client**, pick where it will connect: **MCP**, **Claude Code**, **Cursor**, **VS Code** or **REST API**. Select **Next**.
8. Copy the ready setup. The key is already filled in. Some clients offer a one-click **Add to Cursor** or **Add to VS Code** button.
9. Select **Check connection**. It reports how many spaces the key can read, or that the gateway did not accept it.
10. Under **Try it**, copy a prompt such as `Search my spaces for onboarding.` and paste it into the agent. Select **Done** to go to the agent's page.

New agents made here start with **Auto discovery** on: when the agent searches without naming a space, Context Gateway picks the spaces that fit the question, among those the agent may read. It takes effect where intelligence is available: on Context Gateway Cloud, that is the Ultimate plan. Otherwise the agent searches every space it may read. An admin can change this on the agent's **Auto discovery** tab.

## What an agent can do once connected

Over the connection, an agent can search the spaces it may read, read whole documents, remember what its person tells it, and load skills. It can never see more than its key allows, or more than the person it acts for may read.

## Look after your agents

Open **Agents** to see each agent, its requests and tokens today, its keys and what it remembers about each person. From an agent's page you can renew or revoke a key, and select **Forget all memories**.

## Common problems

| Problem | What to do |
|---|---|
| "Your role cannot create keys. Ask an admin." | Ask an admin of your organization to change your role |
| **Check connection** says the gateway did not accept the key | Copy the key again from the setup, with no spaces before or after. If it expired, create a new one |
| "Connected. No spaces readable yet." | The key works, but no space is shared with the agent or its groups. Share a space with it. See [Share a space](share-a-space.md) |
| The desktop app never asks you to sign in | Check that you pasted the address ending in `/mcp`, and that the app supports custom connectors |
| You lost the key | Keys are shown once. Create a new key, and revoke the old one on the agent's page |
| "Your plan allows up to N." when you create a key | Your organization has as many access tokens as its plan allows. Revoke keys you no longer use |
