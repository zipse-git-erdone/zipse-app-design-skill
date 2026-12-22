# Zipse App Design

Build Rewst apps that use one shared style guide and component library. The `zipse-app-design` skill finds your organization’s **App Style Guide** or creates it as a standalone Rewst App Builder draft. Each new app can use the same colors, typography, controls and interactions.

[Install](#install) · [Set up your guide](#set-up-your-guide) · [Try a dashboard](#try-a-dashboard) · [Explore the guide](#explore-the-guide) · [Browse the skill](skills/zipse-app-design/)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/guide-dark.png">
  <img src="docs/guide-light.png" alt="App Style Guide with Rewst branding showing the sun and moon buttons, brand palette, typography and four example dashboard cards.">
</picture>

## Install

Connect your agent to Rewst App Builder in the organization you want to use. It needs access to find and read apps, plus permission to create or edit drafts for the build below. The bundled [guide generator](skills/zipse-app-design/scripts/guide-package.mjs) runs with Node.js and uses no extra npm packages.

**Codex** — paste this into a chat with the skill installer available.

```text
$skill-installer install https://github.com/zipse-git-erdone/zipse-app-design-skill/tree/main/skills/zipse-app-design
```

**Manual installation** — download or clone this repository and copy the complete [`skills/zipse-app-design`](skills/zipse-app-design/) folder to the matching location below. Start a new conversation after installation.

| Agent | Personal install location | Invoke with |
| --- | --- | --- |
| [Codex](https://developers.openai.com/codex/skills/) | `~/.agents/skills/zipse-app-design/` | `$zipse-app-design` |
| [Claude Code](https://code.claude.com/docs/en/skills) | `~/.claude/skills/zipse-app-design/` | `/zipse-app-design` |

On Windows, `~` means your user folder. Keep `SKILL.md`, `agents/`, `assets/`, `scripts/` and `references/` together. If you installed the earlier `zipse-app-styling` version, move that folder outside your agent’s skills directory before installing this one.

## Set up your guide

In a new conversation, replace `[organization]` with your Rewst organization name. In Claude Code, start with `/zipse-app-design`.

> $zipse-app-design Find or create our App Style Guide in [organization]. Show me where to open it and let me review the design before building any other app.

The agent shares the guide’s name, organization and preview or published link. You can also find it under **App Builder → Apps** by searching for the name the agent gives you. A new guide starts as a standalone **App Style Guide** draft with Rewst branding. Existing guides keep their names and customizations.

1. Open the preview, try both themes and open a sample record.
2. When the agent asks what to match, **reply in the same chat**. Paste a website or app link, give it the path to your brand guide, attach a file if supported, or say **keep Rewst**.
3. Review the updated draft in the same guide. Future conversations use that guide, so you only need to describe the app you want.

**Have a PDF or stylesheet on your computer?** If your agent can read local files, paste a message like this into chat.

> Use my brand guide at `C:\Users\Alex\Downloads\Brand Guide.pdf`. Show me the updated preview in both themes.

You don’t need to upload the PDF to Rewst. If the agent can’t access your computer, attach the file in chat or share a link it can open. You can complete setup entirely in chat. For later changes, ask your agent directly or use **Change brand → Copy request**. Expand **Need to use a file?** for Windows and Mac shortcuts.

## Try a dashboard

Use this prompt after setup or start here and choose the look when the agent shows you the starter.

> $zipse-app-design Build a service desk dashboard in Rewst App Builder for [organization]. Use sample data only. Show four KPIs, a daily ticket trend, a donut by priority and a searchable table. Use native ECharts. Let me filter the table from the donut and clear the filter without moving the page. Check both themes. Leave changes in draft and give me links to the dashboard and the guide you used.

Expect two separate apps. The agent should reuse your existing guide, including its branding. If you have no guide, it creates one with Rewst styling. The dashboard is a separate draft built from that reference. On the next request, check that the agent uses the same guide again.

**How to tell the agent used your guide**

Before building, the agent should identify the working examples it will reuse. After building, it should describe a specific comparison with your guide or tell you what it couldn’t inspect. For example, open a record with a long name. Can you still see its status, reach the next action and return to the same filtered list? The [design check](skills/zipse-app-design/SKILL.md#required-design-check) applies even when the colors and fonts already match.

## Explore the guide

Use the sticky bar under the banner to jump between 21 sections and switch between light and dark modes. The starter includes the Rewst palette, Poppins headings, Montserrat body text, IBM Plex Mono code, searchable Lucide icons, form controls, tables, dialogs and drawers.

Open a drawer to see how the header, content, scrolling and controls work together. The example data and actions are simulated. Your app supplies its own content and permissions.

For a new screen, the agent starts with the closest working component in your guide. It reuses the markup, layout and behavior, maps your fields and permitted actions, and checks the populated result against the original. If your guide lacks a pattern, the agent can use the bundled example for that part and explain any custom UI required.

In **Charts**, hover over a bar or donut slice for details. Toggle a category in the donut legend and watch the total change. Expand **View ECharts option** for reusable JSON. The [component checklist](skills/zipse-app-design/references/data-and-scope.md#dashboard-and-component-checklist) covers App Builder bindings and verification.

**Preview offline** by opening [`assets/preview.html`](skills/zipse-app-design/assets/preview.html) from the downloaded skill with its adjacent assets intact. This preview runs locally and creates nothing in Rewst.

## Customize and reuse

**Change the brand**

> $zipse-app-design Update our existing App Style Guide using the attached brand kit or website URL. Keep the component library and both themes. Show the changes in draft.

**Extend an existing app**

> $zipse-app-design Add a Needs review status to our guide and applications table. Check the badge and filters in both themes.

**Update the skill** by refreshing the installed folder from this repository. Your saved Rewst guide keeps its customizations. To bring a newer example into an older guide, ask the agent to update just that section and preserve your branding.

The agent consults the guide each time you invoke the skill. To propagate styles automatically across participating signed-in apps, configure [shared branding CSS](skills/zipse-app-design/references/branding.md#one-stylesheet-across-rewst-apps). Publishing, changing organization settings and updating existing apps are separate actions.

## Included assets

The [guide template](skills/zipse-app-design/assets/preview.html) embeds its fonts and license notices. [Lucide notices](skills/zipse-app-design/assets/LUCIDE-LICENSE.txt) accompany the icon assets. The starting palette and typography follow the [Rewst style guide](https://styleguide.rewst.io/).

App Builder renders native ECharts. Only the offline preview loads the bundled Apache ECharts 6.0.0 distribution ([license](skills/zipse-app-design/assets/echarts-6.0.0/LICENSE), [notice](skills/zipse-app-design/assets/echarts-6.0.0/NOTICE)).
