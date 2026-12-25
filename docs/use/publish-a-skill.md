---
title: Publish and share a skill
description: Publish a skill once for your organization, choose who may use it, and read its security result.
---

A **skill** is a set of instructions, with any files they need, that an agent loads to do a task the way your company does it. For example: how to fill in an expense form, or how to write a release note. You publish it once in the console, and every agent you connect can load it over the connection it already uses.

Skills are on the Standard and Ultimate plans of Context Gateway Cloud. On the Basic plan, the Skills page says **Skills are on the Standard plan and above.** Publishing needs the Developer or Admin role.

## What a skill looks like

A skill is a folder with a file named `SKILL.md`. The file starts with a short header, then the instructions:

```markdown
---
name: expense-report
description: Fill in and check an expense report. Use when someone asks to file or review expenses.
---

# Expense report

1. Ask for the receipt and the project code.
2. Fill in the form in `form-template.md`.
3. Check the total against the receipt before you submit.
```

- `name` uses lowercase letters, numbers and single hyphens, up to 64 characters.
- `description` says what the skill does and when to use it, up to 1,024 characters. Agents read it to choose a skill, so make it specific.
- Other files in the folder, such as `form-template.md`, are part of the skill.

## Publish a skill

1. Open **Skills** in the sidebar (under Resources) and select **New skill**.
2. Choose how to add it:
   - **Write**: enter the **Name**, then type the `SKILL.md` text under **Instructions**.
   - **Upload**: select **Choose folder** for a folder, or **Choose zip or SKILL.md** for a zip file or a single file.
   - **Import from Git**: choose the **Host** (GitHub or GitLab), enter the **Repository** (such as `acme/skills`), and optionally a **Branch or tag** and a **Folder**. Every folder with a `SKILL.md` becomes a skill, up to 50 at a time.
3. Under **Who may use it**, choose **Everyone (\*)**, or groups, people and agents.
4. Select **Publish skill**.

Before any agent can load it, the skill is checked for security problems. The skill page opens with the result.

## Read the security result

Each version gets a verdict:

| Verdict | What it means |
|---|---|
| Passed | No problems found. Agents may load it |
| Warning | Open warnings. Agents may still load it |
| Blocked, or **Quarantined** | Held back by a security check. It is never served to agents |

Open the **Security** tab to see each finding, with a link to the file and line. If a version is quarantined, fix the file and publish a new version. An admin can also accept a finding on the [Skill security](../administrator/skill-security.md) page, with a reason.

## Change a skill

Each publish makes a new numbered version. Agents get the newest one that is not held back.

1. Open the skill and select **New version**.
2. Add the changed files, then select **Publish version**.

If nothing changed, no new version is made, and the console says so. The **Versions** tab lists every version. Select **Roll back** on an older one to serve it instead; agents get it until you select **Resume newest** or publish again.

## Share a skill

Open the skill and go to the **Access** tab. **Read** lists who may load and use it. **Write** lists who may publish new versions. Change the lists and save. On the Skills list, select a row's arrow to see who may use it and how often it was loaded this week.

The **Usage** tab shows which agents loaded the skill, and how often.

## Use a skill in an assistant

Connect the assistant once, on the **Connect** page (see [Connect an assistant or agent](connect-an-assistant.md)). Then ask it, for example, `List my skills.` or `Use the skill expense-report to file this receipt.` The assistant loads only the skills its person and its key may use.

## Ultimate plan extras

On the Ultimate plan the Skills page has an **Insights** tab, and new versions get a second review:

- **Try a task**: describe a task and select **Find skills** to see which skills an agent would pick.
- **Skill health**: select **Run health check** to find near copies, skills that may disagree, vague descriptions, stale skills and unused ones.
- A description helper that suggests a description for a skill. It is never saved unless you save it.
- A security review of each new version. It can only make a verdict stricter, never more lenient, and it never stops a publish.

These count against your organization's daily intelligence calls.

## Common problems

| Problem | What to do |
|---|---|
| "The folder needs a SKILL.md file." | Put a file named exactly `SKILL.md` at the top of the folder |
| "The name uses lower case letters, digits and single hyphens, up to 64 characters." | Rename the skill in its header, for example `expense-report` |
| "Nothing changed, so no new version was made." | The files are the same as the newest version. Change something, or leave it |
| The version is **Quarantined** | Open the **Security** tab, fix what each finding points to, and publish again |
| An assistant does not see the skill | Check the skill's **Access** tab, and that the assistant is connected to the same organization |
| "Your plan allows up to N MB of skills." | Your organization's skills use all the storage its plan allows. Remove skills you no longer need, or ask the owner to change the plan |
