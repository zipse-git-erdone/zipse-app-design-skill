# Zipse App Design

Create an interactive style guide for a Rewst App Builder app or a website. Start with the included Rewst design, match an existing app, or use a website or brand guide as your reference.

[Install](#install) · [Try a first prompt](#try-a-first-prompt) · [Browse the skill](skills/zipse-app-design/)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/guide-dark.png">
  <img src="docs/guide-light.png" alt="Rewst style guide showing the theme switch, brand palette, typography and four example dashboard cards.">
</picture>

## Explore the guide

[Download the interactive preview](https://raw.githubusercontent.com/zipse-git-erdone/zipse-app-design-skill/main/skills/zipse-app-design/assets/preview.html) and open the saved HTML file in your browser. If you see source code, save the page as `preview.html`. The guide works offline with fictional data.

- Switch between **Light** and **Dark**. Compare color scales and text contrast in each mode.
- Choose **Icons** to search Lucide, preview different sizes and copy an SVG.
- Open **Forms** to try the controls, then explore the table, modal and drawer.
- Choose **Change brand** to prepare a request for your agent using a URL or brand brief. The preview itself never visits the URL or changes a live app.

## Install

Install the complete [`skills/zipse-app-design`](skills/zipse-app-design/) folder. Keep `SKILL.md`, `agents/`, `assets/` and `references/` together.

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

Invoke the skill in your agent and choose the prompt that fits your project.

**Start a new app**

> Create a full style guide and one populated performer application screen for a music festival. Use the festival website I provide as the brand reference. Show me both themes locally before changing anything live.

**Document an existing app**

> Build a style guide from this app’s existing typography, colors and components. Show which examples come from the app and which are suggestions. Leave the app unchanged.

**Extend a design**

> Add a “Needs review” state to the existing guide and a sample application row. Reuse the current palette where possible. Check the result on desktop and mobile in both themes.

Each independent project starts from a fresh copy of the template. Follow-up edits use that project’s guide. To work in a live Rewst app, your agent needs a configured connection and access to the intended app.

## Included assets

The [guide template](skills/zipse-app-design/assets/preview.html) embeds its fonts and their license notices. [Lucide license notices](skills/zipse-app-design/assets/LUCIDE-LICENSE.txt) accompany the icon assets. The starting palette and typography follow the [Rewst style guide](https://styleguide.rewst.io/).
