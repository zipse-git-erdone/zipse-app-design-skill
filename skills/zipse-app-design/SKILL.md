---
name: zipse-app-design
description: Use for Rewst App Builder design, styling, builds and edits. Find or create the organization's standalone Style Guide and component library, show the user where to preview or rebrand it, then reuse its working components. Also use for web UI, layout, UX, branding, typography, palettes, imports, wiring and system pages.
---

# Zipse App Design

**Use the brief to decide what people need to do. Use the approved guide to decide how it looks and behaves.** Read the current saved guide on every design task, including in a new conversation. Respect explicit exceptions within their scope. Preserve working flows. Never replace a customized guide with the bundled starter.

## Reuse working components by default

For Rewst, [find or create the organization’s guide](#rewst-design-starts-with-the-organizations-guide) first. For other sites, use their own design system and closest working screen.

1. **Find the closest working example before writing markup.** Open it, including menus, dialogs or drawers involved in the task. Inspect its markup, styles and handlers from trigger through dismissal and focus return. In your first update after inspection, name the guide, examples and parts you’ll reuse. Matching colors and fonts alone is insufficient.
2. **Keep the structure and behavior.** Start from the actual markup and classes. Trace required parent selectors, theme variables, bound controls and handlers. Preserve alignment, density, type, spacing, control sizes, icon insets and focus behavior. Let long content scroll in its intended region. Never shrink the design just to fit more above the fold.
3. **Adapt the content.** Map real fields and permitted actions for the current user and state. Keep structured facts in labeled fields, free text in its own section and history in a separate sequence. Omit irrelevant groups, sample actions and fictional data from live workflows.
4. **Combine approved parts when the task is new.** A drawer can serve a different purpose while keeping its placement, header, scroll region and dismissal behavior. Check other guide sections before adding UI. For a genuine gap, adapt only the missing part from the [bundled examples](assets/preview.html) to the approved design. Explain any custom UI or necessary accessibility or platform adjustment. If you cannot access the guide, report the blocker. Never silently substitute the starter.

## Required design check

Before repeating a pattern, render one instance with representative content and compare it with the working example. After the last change or export, compare the result with the reference at normal size, in the same viewport, theme and open state. For a small edit, check the affected area and its neighbors. For a new screen, plan what people should notice first, second and third before building. Compare that order with what actually draws the eye.

- **Purpose.** Can people tell where they are, what needs attention and what they can do next? Keep the relevant state and action near the thing they affect.
- **Readability.** Scan only headings, labels, values and actions. Can someone make the decision without reading a paragraph? Check long text, missing values and a narrow width. Keep essential information visible.
- **Hierarchy.** Does the strongest emphasis belong to the most important decision? Check the whole screen for competing buttons, badges, chart colors and oversized headings. Check actual text contrast and font rendering in each supported theme.
- **Use of space.** Does each group help someone decide, compare or act? Avoid redundant copy, unnecessary nested cards and filler metrics. Preserve deliberate breathing room and existing content outside the requested change.
- **Consistency.** Would this belong beside the original component? Compare layout, typography, spacing and controls. Exercise the main action, feedback and return. For editable forms, check cancel, reopen and an authorized sample save. Verify displayed and submitted values agree.

Fix mismatches at their source and inspect again. Check inherited styles, winning rules, media queries and late overrides when the result drifts. If the guide or render is unavailable, say exactly what you could not compare. Source inspection alone cannot establish visual readiness.

## Rewst design starts with the organization's guide

For Rewst builds and visual edits, follow [the guide procedure](references/style-guide.md) **before designing the target**. Honor read-only, offline, no-new-app and target-only limits. Skip guide creation for unrelated wiring or ordinary websites.

1. **Find the guide.** Confirm the environment and organization. Check **App Style Guide**, other names and drafts. Inspect candidates and reuse the approved guide across projects. Incomplete access or an ambiguous match is a reason to resolve the lookup, never to create a duplicate.
2. **Create only if missing.** After a complete search, create one standalone **App Style Guide** draft from the [full template](assets/preview.html) with the [package generator](scripts/guide-package.mjs). Use that name for the app, home page and banner. Start with Rewst branding, the full-width layout, sticky navigation and sun/moon buttons below the banner, and all working examples. Verify the saved guide in App Builder.
3. **Show the guide first.** Before building, tell the user which organization and guide you found or created. Share its verified draft preview or published link, clearly labeled. If a link is unavailable, give the exact app name, ID and how to find it under that organization's App Builder. State what you could not open. Keep the guide and product links distinct.
4. **Ask once in chat.** Handle setup in this conversation. Reserve **Change brand** for optional later changes. When showing a new or unreviewed starter, point out the sun and moon buttons. If the user hasn't chosen a look, ask “Do you already have a style guide or brand you want me to match? Send a website or app link, paste the path to your stylesheet, PDF or screenshot, or say ‘keep Rewst.’” Mention attachments if the chat supports them. Wait for the answer before building the product. Skip the question when the user already supplied a reference or chose a direction, or the organization has an approved guide.
5. **Use the reference directly.** Read the supplied file or link with the agent’s tools. No upload to App Builder is needed. If you can’t open it, explain why and ask for an accessible link or chat attachment. Follow [first-use and brand changes](references/style-guide.md#first-use-and-brand-changes) to update the same guide, preserve its components and show the revised preview. Stop there for setup alone or when the user wants to review first. Never reset a customized guide. Publishing, shared settings and other apps require their own scope.

**Use App Builder's supported components and bindings.** Check current App Builder guidance for how each component works, including in demos. If a guide example is a static mock or uses an outdated mechanism, preserve its layout and implement the behavior with the supported platform component. Preserve existing supported behavior.

For **dashboards and charts**, read [the component checklist](references/data-and-scope.md#dashboard-and-component-checklist) and the connected App Builder charts guidance. Use native Apache ECharts (`data-echarts-option`) for new charts, including sample charts. Start from the guide’s **Charts** section. Never draw a data chart by hand with SVG, CSS or canvas. Check the saved option and exercise interactions on the served page.

## Design and interaction

- For new screens and extensions, read [visual hierarchy and use of space](references/surfaces-and-states.md#visual-hierarchy-and-use-of-space) and [visual verification](references/verification.md#inspect-visual-quality). Group related work, reveal details on selection and preserve context on return. Keep keyboard access and important actions available without hover.
- For a scoped edit, follow [the existing design](references/surfaces-and-states.md#establish-what-can-change). Preserve the product’s name, logo, colors, typography, voice and working flows unless the user requests a change. Borrow layout relationships without importing another brand. Keep necessary limits, safety notices and simulated outcomes explicit.
- For a website reference, brand change or shared CSS, read [stylesheets and branding](references/branding.md). Extend [color and type roles](references/surfaces-and-states.md#color-relationships-and-typography) before introducing new ones. Check harmony across a populated screen separately from contrast. Keep status meanings consistent across themes.
- Continue the established icon family. Default to Lucide for Rewst and new surfaces. Prefer supported native icons, then installed components or [official exports](assets/icons.json) with their [license](assets/LUCIDE-LICENSE.txt). Name icon-only controls. Preserve the guide’s [searchable catalog](references/style-guide.md#lucide-for-rewst). Check [dropdown insets](references/surfaces-and-states.md#dropdowns) with the longest label at phone width.
- For [system pages](references/surfaces-and-states.md#system-pages), carry through the brand. Keep sign-in focused on access. Never show working app navigation or unresolved personal data in a sign-in or loading shell.

### Websites

Follow the site's existing documentation structure and design system. If the website uses a Rewst company guide, read that guide. Create a local preview only when appropriate to the requested deliverable.

## Rewst App Builder

1. **Confirm the target.** Read current operating/task guidance for the chosen MCP or frontend lane. Confirm authenticated organization and target app before writing. If the lane is unstated, use the one implied by the request and state it. Reuse discovery unless the target, revision, or contradictory evidence changes.
2. **Preserve the source.** Read the actual HTML, app, and guide, including open states and working interactions. Keep an untouched source/export or saved revision. Edit the intended target. A reference app used to build a guide stays unchanged. State any missing reference evidence.
3. **Use the correct style source.** Check company branding, shared CSS, App Styles and page rules. Reuse existing roles before adding local styles. For imports, preserve the supplied artifact through supported translation and check saved fidelity before further wiring.
4. **Connect one slice.** Read [data and scope](references/data-and-scope.md) before changing data or actions. Inspect real fields, options, identities, and execution scope. Bind values into the approved UI’s existing slots and keep existing copy and structure. Add explanatory paragraphs or extra status rows only when the user asks for them. Keep required feedback compact in the component’s existing status area. Keep remaining demonstration behavior working and distinguish it from real results.
5. **Verify the change.** Follow [verification](references/verification.md). Inspect the full receipt, read back saved values and exercise affected behavior on the actual served app. After live data loads, compare the affected component with the approved design and check that only the controls for that state are visible. For example, Retry should disappear once a list loads. Publication follows the request; it is not implied by this sequence.

## Boundaries

- Never silently remove, disable, grey out, or relabel approved UI to hide unfinished wiring. Never report simulation as an external mutation.
- Preserve platform-owned authentication. Use supported configuration, not replacement credential scripts or auth HTML.
- Stay on supported customer paths. No private APIs, dev login, database edits, or platform patches to make an app test pass.
- Keep technical audit/debug details in delivery notes unless they help the customer make a decision.
- Continue within existing authorization. Ask only for a material missing choice or required permission; this skill does not expand scope.

## Handoff

Report what changed and was preserved, live/demo coverage, and observed saved, published, and served state with the URL or exact blocker. For design work, link the selected guide, name the components and actual classes or shared rules reused, and give one concrete observation from the populated or open state and its outcome. Explain intentional differences. Skip a checklist recital. Separate pending checks from evidence. A platform defect needs an honest report, not stronger guidance or a removed feature.
