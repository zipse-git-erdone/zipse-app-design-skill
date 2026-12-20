# Zipse App Design

Use `$zipse-app-design` when building or editing a Rewst app. The agent finds your organization's Style Guide app, creates it if missing, then uses its styles, components and interactions for the work you asked for.

[Install](#install) · [Try a first prompt](#try-a-first-prompt) · [Browse the skill](skills/zipse-app-design/)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/guide-dark.png">
  <img src="docs/guide-light.png" alt="App Style Guide with Rewst branding showing the sun and moon buttons, brand palette, typography and four example dashboard cards.">
</picture>

## What happens in Rewst

1. **Find the guide.** The agent checks the connected organization for an existing guide, including drafts and renamed apps.
2. **Create it once.** If missing, the agent creates a standalone **App Style Guide** draft in App Builder. It starts with the Rewst palette, Poppins headings, Montserrat body text and IBM Plex Mono for code. The name stays the same when you change the brand. In the sticky bar below the banner, choose the sun for light mode or the moon for dark mode. Explore 21 sections, including searchable icons, form fields, tables, interactive Apache ECharts, dialogs and drawers.
3. **Use it for each app.** The agent reads the saved guide before styling a target. Give it a website or brand kit to reskin that same guide. Keep one reference across projects.

Your agent needs Rewst App Builder access in the intended organization. The [package generator](skills/zipse-app-design/scripts/guide-package.mjs) uses Node.js and the bundled [interactive example](skills/zipse-app-design/assets/preview.html). Open the HTML with its adjacent assets to inspect the example offline. In **Charts**, toggle a legend item or expand **View ECharts option** for reusable JSON. The [component checklist](skills/zipse-app-design/references/data-and-scope.md#dashboard-and-component-checklist) covers App Builder bindings and verification. Only the offline preview loads the bundled Apache ECharts 6.0.0 distribution ([license](skills/zipse-app-design/assets/echarts-6.0.0/LICENSE), [notice](skills/zipse-app-design/assets/echarts-6.0.0/NOTICE)). App Builder renders its own native charts.

The skill reuses your guide each time you invoke it. Automatic updates across signed-in apps require [shared branding CSS and participating apps](skills/zipse-app-design/references/branding.md#one-stylesheet-across-rewst-apps). Publishing, changing shared settings and updating other apps are separate actions.

## Install

Install the complete [`skills/zipse-app-design`](skills/zipse-app-design/) folder. Keep `SKILL.md`, `agents/`, `assets/`, `scripts/` and `references/` together.

**Codex** — paste this into a chat with the skill installer available.

```text
$skill-installer install https://github.com/zipse-git-erdone/zipse-app-design-skill/tree/main/skills/zipse-app-design
```

**Manual installation** — copy the folder to one of the locations below. Start a new conversation after installation.

| Agent | Personal install location | Invoke with |
| --- | --- | --- |
| [Codex](https://developers.openai.com/codex/skills/) | `~/.agents/skills/zipse-app-design/` | `$zipse-app-design` |
| [Claude Code](https://code.claude.com/docs/en/skills) | `~/.claude/skills/zipse-app-design/` | `/zipse-app-design` |

On Windows, `~` means your user folder. If you installed the earlier `zipse-app-styling` version, move that folder outside your agent’s skills directory before installing this one. Keep any customized project guides.

## Try a first prompt

**Build an app**

> Use $zipse-app-design to build a performer application form in Rewst App Builder. Show me the form and the guide you used.

**Open the library**

> Use $zipse-app-design to show me our App Style Guide in Rewst.

**Change the brand**

> Use $zipse-app-design to update our existing guide from the attached brand kit. Keep the component library and both themes. Leave the changes in draft.

**Extend an existing app**

> Use $zipse-app-design to add a Needs review status to the guide and the applications table. Check it in both themes.

## Included assets

The [guide template](skills/zipse-app-design/assets/preview.html) embeds its fonts and their license notices. [Lucide license notices](skills/zipse-app-design/assets/LUCIDE-LICENSE.txt) accompany the icon assets. The starting palette and typography follow the [Rewst style guide](https://styleguide.rewst.io/).
