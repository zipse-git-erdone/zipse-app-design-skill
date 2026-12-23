# Zipse App Design

Build Rewst apps that use one shared style guide and component library. The `zipse-app-design` skill finds your organization’s **App Style Guide** or proposes creating it as a standalone Rewst App Builder draft. Each new app can use the same colors, typography, controls and interactions.

[Install](#install) · [Set up your guide](#set-up-your-guide) · [Try a dashboard](#try-a-dashboard) · [Explore the guide](#explore-the-guide) · [Browse the skill](skills/zipse-app-design/)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/guide-dark.png">
  <img src="docs/guide-light.png" alt="App Style Guide with Rewst branding showing the sun and moon buttons, brand palette, typography and four example dashboard cards.">
</picture>

## Install

Use the current Rewst App Builder with MCP support. Classic App Builder is unsupported. You can [preview the starter offline](#explore-the-guide) without a connection.

1. In the target Rewst organization, open **Settings → AI Access → MCP tokens → Connect AI Tools**. Copy **Rewst MCP endpoint** for the full tool set. Use the URL shown, including any regional host or organization ID. The Slim endpoint has a different tool set.
2. Add that URL as a remote MCP server in your agent. Use OAuth discovery where supported and sign in to Rewst. Follow your organization’s approved connection method if OAuth is unavailable. Keep tokens out of chat.
3. Check access with your administrator. App discovery needs `apps:read`. Creating and editing drafts also needs `apps:write`. Only request `apps:publish` for publishing. Organization roles and individual tool requirements still apply.
4. Install the skill below. The [guide generator](skills/zipse-app-design/scripts/guide-package.mjs) uses Node.js with no extra npm packages.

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

> $zipse-app-design Find our App Style Guide in [organization]. If there isn’t one, ask me about setup. Let me review the design before building any other app.

The agent checks your organization and looks for an existing guide, including renamed apps and drafts. It shares the preview or published link and preserves your customizations. If there is no guide, expect a question like this.

> May I create an App Style Guide draft in [organization]? Should I keep Rewst styling or match an existing design? Send a website, app link, file path or attachment.

Reply in chat. You can ask to preview the Rewst starter first. For a custom look, review the proposed changes before the agent saves them. Open the preview, try both themes and inspect a sample record. Once you choose the design, future conversations use that guide.

**What the agent can change.** Confirm the destination and intended draft change before writing. Publishing, organization-wide settings and external libraries need separate approval. Verification uses local examples and safe reads by default. Each real submission or workflow run needs its own explicit yes.

**Have a PDF or stylesheet on your computer?** If your agent can read local files, paste a message like this into chat.

> Use my brand guide at `C:\Users\Alex\Downloads\Brand Guide.pdf`. Show me the updated preview in both themes.

You don’t need to upload the PDF to Rewst. If the agent can’t access your computer, attach the file in chat or share a link it can open. You can complete setup entirely in chat. For later changes, ask your agent directly or use **Change brand → Copy request**. Expand **Need to use a file?** for Windows and Mac shortcuts.

## Try a dashboard

Use this prompt after setup or start here and choose the look when the agent shows you the starter.

> $zipse-app-design Build a service desk dashboard in Rewst App Builder for [organization]. Use sample data only. Show four KPIs, a daily ticket trend, a donut by priority and a searchable table. Use native ECharts. Let me filter the table from the donut and clear the filter without moving the page. Check both themes. Leave changes in draft and give me links to the dashboard and the guide you used.

Expect two separate apps. The agent should reuse your existing guide and its branding. If you have no guide, approve its creation and choose the design first. The dashboard is a separate draft built from that reference. On the next request, check that the agent uses the same guide again.

**How to tell the agent used your guide**

Before building, the agent should identify the working examples it will reuse. After building, it should describe a specific comparison with your guide or tell you what it couldn’t inspect. For example, open a record with a long name. Can you still see its status, reach the next action and return to the same filtered list? The [design check](skills/zipse-app-design/SKILL.md#required-design-check) applies even when the colors and fonts already match.

## Include system pages

> $zipse-app-design Update the system pages in [app] for [organization] to match our guide. Make loading look like a soft preview of the app. Leave the changes in draft.

For new customer-facing apps and full reskins, the skill checks sign-in, email code, access denied, page not found and loading. The [system page procedure](skills/zipse-app-design/references/surfaces-and-states.md#system-pages) keeps authentication in Rewst and builds the loading background from empty shapes. Only the loading cue stays sharp. Enabling a page can make it live immediately.

## Explore the guide

Use the sticky bar under the banner to jump between 21 sections and switch between light and dark modes. The starter pairs Poppins headings with Montserrat body text and IBM Plex Mono code. Explore the palette, icons, forms, tables, dialogs and drawers in both themes.

The starter uses Rewst indigo for primary actions, solid selected radios and table progress gradients. Selected filters and page numbers use a lighter touch. Deep teal accents support the primary color, amber highlights occasional details and green signals success.

Keep the layout and all 21 sections when changing brands. Apply your palette, type and approved assets across examples and states, including hover, focus, disabled, loading, errors and open drawers. Spacing, density and component behavior stay the same unless you or your design specifications call for changes. **Icons** names the approved set and links to [Lucide](https://lucide.dev/icons/) by default. The components use inline SVGs, so the App Builder import skips the full icon catalog. Updating the skill leaves previously configured external libraries in existing guides unchanged.

Open **Additional brand guidelines** under the color palette for brand-specific rules on voice, imagery and usage that go beyond the component examples.

In **Data tables**, try the searchable client roster, compare it with its loading state and inspect the long-text and permissions tables. The starter keeps data rows neutral and uses color to draw attention to meaningful differences. Updating the skill leaves existing guide apps unchanged.

Open a drawer to see how the header, content, scrolling and controls work together. The example data and actions are simulated. Your app supplies its own content and permissions.

For a new screen, the agent starts with the closest working component in your guide. It reuses the markup, layout and behavior, maps your fields and permitted actions, and checks the populated result against the original. If your guide lacks a pattern, the agent can use the bundled example for that part and explain any custom UI required.

In **Charts**, hover over a bar or donut slice for details. Toggle a category in the donut legend and watch the total change. Expand **View ECharts option** for reusable JSON. The [component checklist](skills/zipse-app-design/references/data-and-scope.md#dashboard-and-component-checklist) covers App Builder bindings and verification.

**Preview offline** by opening [`assets/preview.html`](skills/zipse-app-design/assets/preview.html) from the downloaded skill with its adjacent assets intact. This preview runs locally and creates nothing in Rewst.

## Customize and reuse

**Change the brand**

> $zipse-app-design Propose an update to our App Style Guide using the attached brand kit or website URL. Keep the component library and both themes. Show me the differences before saving.

**Extend an existing app**

> $zipse-app-design Add a Needs review status to our guide and applications table. Check the badge and filters in both themes.

**Update the skill** by refreshing the installed folder from this repository. Your saved Rewst guide keeps its customizations. To bring a newer example into an older guide, ask the agent to update just that section and preserve your branding.

The agent consults the guide each time you invoke the skill. To propagate styles automatically across participating signed-in apps, configure [shared branding CSS](skills/zipse-app-design/references/branding.md#one-stylesheet-across-rewst-apps). Publishing, changing organization settings and updating existing apps are separate actions.

## Included assets

The [guide template](skills/zipse-app-design/assets/preview.html) embeds its fonts and license notices. [Lucide notices](skills/zipse-app-design/assets/LUCIDE-LICENSE.txt) accompany the icon assets. The starter adapts colors and typography from the [Rewst style guide](https://styleguide.rewst.io/).

App Builder renders native ECharts. Only the offline preview loads the bundled Apache ECharts 6.0.0 distribution ([license](skills/zipse-app-design/assets/echarts-6.0.0/LICENSE), [notice](skills/zipse-app-design/assets/echarts-6.0.0/NOTICE)).
