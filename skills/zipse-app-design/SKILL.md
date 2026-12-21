---
name: zipse-app-design
description: Use for Rewst App Builder design, styling, builds and edits. Find or create the organization's standalone Style Guide and component library, show the user where to preview or rebrand it, then reuse its working components. Also use for web UI, layout, UX, branding, typography, palettes, imports, wiring and system pages.
---

# Zipse App Design

**The approved guide is the design source for this organization.** Read the current saved guide on every design task, including in a new conversation. Use the user's brief to decide what people need to do and the guide to decide how it looks and behaves. Follow explicit exceptions within their requested scope. Keep the existing product’s working flows. Never assume the bundled starter supersedes a customized guide.

## Reuse working components by default

For Rewst, [find or create the guide](#rewst-design-starts-with-the-organizations-guide) first. Before writing markup, identify the closest working layout and the components for the task. Inspect their actual markup, styles and handlers, including open states. A matching palette, screenshot or class name alone does not establish reuse.

**Keep the guide’s component geometry through delivery.** Preserve spacing, typography, grouping, control sizes and icon insets unless the user requests a change or a demonstrated accessibility or platform constraint requires it. Let long content scroll in its intended region. Never compress components just to fit more above the fold. Keep bound native controls and match their appearance and focus behavior.

**Compose new layouts from existing parts.** If no single example fits, combine approved components. Preserve the page structure, alignment, density and interaction conventions that apply. For example, a drawer can hold any task while retaining its placement, header, scroll region and dismissal behavior. The sample data and workflow are illustrative.

1. **Identify the source.** In the first progress update after inspecting the guide, name the guide, the example or examples you selected and which parts you will reuse. Follow the interaction from its trigger through dismissal and focus return. For a small edit, limit this to the affected component.
2. **Start with the parts that fit.** Reuse the example’s markup, classes and interaction patterns. Trace required parent selectors, theme variables and handlers. Keep them or adapt their scope to the target. Map the app’s real fields and the actions permitted for the current user and record state into those components. Keep structured facts in labeled fields, free text in its own section and history in a separate sequence. Omit groups that have no relevant content.
3. **Explain any gap.** Check the guide’s other components before inventing a new one. For a missing pattern, consult the [bundled examples](assets/preview.html) and adapt only what’s missing to the approved design. Explain any remaining gap that requires custom UI. Never silently replace an inaccessible guide with the starter.
4. **Compare before finishing.** After the final edit or export, compare each populated variant with the guide at normal size in the same viewport, theme and open state. Can someone recognize the task, see the record and its state when relevant, and find the next action without reading a paragraph? Fix anything that obscures them.
5. **Check the final styles and behavior.** Inspect winning rules, inheritance, media queries and late overrides. Check spacing, type, padding, borders, line height and control insets in context. Remove unrequested overrides at their source. Where applicable, check cancel, reopen and an authorized sample save. Verify displayed values match submitted values. Report required differences and anything you could not check, including an unavailable guide or rendered view.

## Rewst design starts with the organization's guide

For Rewst builds and visual edits, follow [the guide procedure](references/style-guide.md) **before designing the target**. Honor read-only, offline, no-new-app and target-only limits. Skip guide creation for unrelated wiring or ordinary websites.

1. **Find the guide.** Confirm the environment and organization. Check **App Style Guide**, other names and drafts. Inspect candidates and reuse the approved guide across projects. Incomplete access or an ambiguous match is a reason to resolve the lookup, never to create a duplicate.
2. **Create only if missing.** After a complete search, create one standalone **App Style Guide** draft from the [full template](assets/preview.html) with the [package generator](scripts/guide-package.mjs). Use that name for the app, home page and banner. Start with Rewst branding, the full-width layout, sticky navigation and sun/moon buttons below the banner, and all working examples. Verify the saved guide in App Builder.
3. **Show the guide first.** Before building, tell the user which organization and guide you found or created. Share its verified draft preview or published link, clearly labeled. If a link is unavailable, give the exact app name, ID and how to find it under that organization's App Builder. State what you could not open. Keep the guide and product links distinct.
4. **Set the look once.** For a new or unreviewed starter with no design direction, show how to preview both themes. Ask whether to keep Rewst, match an existing app, or use a website, screenshot or brand kit. Wait for that choice before building the product. Reuse an already chosen direction or approved guide without asking again, including in later conversations. For setup alone, stop after the guide is ready to review.
5. **Explain how to change it.** At setup, point out **Change brand → Copy request**. The user pastes that request into an agent chat, or gives the reference directly. Copying alone changes nothing. If the control is absent, offer the [direct prompt](references/style-guide.md#first-use-and-brand-changes). Apply requested guide changes to the same app, preserve its components and show the updated preview before reuse. If the user wants to review first, wait for their response. Never reset a customized guide. Publishing, shared settings and changes to other apps require their own scope.

**Use App Builder's supported components and bindings.** Check current App Builder guidance for how each component works, including in demos. If a guide example is a static mock or uses an outdated mechanism, preserve its layout and implement the behavior with the supported platform component. Preserve existing supported behavior.

For **dashboards and charts**, read [the component checklist](references/data-and-scope.md#dashboard-and-component-checklist) and the connected App Builder charts guidance. Use native Apache ECharts (`data-echarts-option`) for new charts, including sample charts. Start from the guide’s **Charts** section. Never draw a data chart by hand with SVG, CSS or canvas. Check the saved option and exercise interactions on the served page.

Keep small changes focused. Use the guide's relevant examples and check the affected states.

## Design and interaction

For visual work, use the relevant parts of [surfaces and states](references/surfaces-and-states.md). For a brand, website reference, or reusable CSS, use [stylesheets and branding](references/branding.md).

### Preserve identity and edit the copy

Use the established product name, logo, colors, type, icon family and voice unless the user requests a change. Check the existing app and supplied assets first. A layout reference supplies relationships. Its brand and example content belong to that reference. Continue the existing icon family. Use Lucide for Rewst. Keep the full searchable Lucide catalog in standalone guides. Default to Lucide for new surfaces. Check the target icon picker or supported names first. Prefer native names and installed Lucide components. For offline guides or missing named glyphs use [official Lucide exports](assets/icons.json) with [license](assets/LUCIDE-LICENSE.txt). Avoid invented paths and mixed families. For dynamic catalogs see [External libraries](references/style-guide.md). Keep symbols consistent across navigation, actions and status. Name icon-only controls.

Write only what helps the visitor decide or act. Prefer precise labels, values, status, consequences and recovery. Remove instructions that repeat the controls and implementation notes from customer screens. Keep necessary limits, safety notices and unsaved or simulated outcomes explicit.

### Design the whole screen

For a new screen or substantial redesign, read [Visual hierarchy and use of space](references/surfaces-and-states.md#visual-hierarchy-and-use-of-space) and [Inspect visual quality](references/verification.md#inspect-visual-quality). Apply them even when a stylesheet or complete guide already exists.

1. **Plan the visitor’s path.** Name the first three things they should notice, in order, and what they can do next. Decide which work belongs together, what appears only after a selection, and what deserves its own destination. Use a reference to identify why the composition works. Carry those relationships into the current task. Leave behind unrelated features, branding and page structure.
2. **Prove one populated view.** Run the [component comparison](#reuse-working-components-by-default) before repeating a pattern. Open the main task. Check that controls sit near the information they act on and that users can return without losing context.
3. **Revise from what you see.** Compare the actual first three reads with the plan. Fix competing emphasis, awkward gaps, buried actions and repeated destinations. Keep intentional breathing room. Do not invent widgets, metrics or navigation to fill space. Recheck the result at a narrow width and with fewer actions or less data when relevant. A passing workflow or matching palette proves only that part of the work.

At handoff, briefly identify the populated and open states inspected, one concrete design observation and its outcome. If you could only inspect source, give a provisional critique and leave visual readiness unverified. Reserve a demo-ready design verdict for a rendered screen you have actually inspected. Keep small edits scoped to the affected region.

### Preserve and extend existing work

Follow the main task through action, feedback, recovery and return. Preserve working flows and check keyboard access. Extend the existing stylesheet, keeping reusable patterns together. For dropdowns, match the template’s inset arrow and check the longest label at phone width. Use the relevant [branding guidance](references/branding.md) for new or extended visual roles.

### Websites

Follow the site's existing documentation structure and design system. If the website uses a Rewst company guide, read that guide. Create a local preview only when appropriate to the requested deliverable.

## Rewst App Builder

1. **Confirm the target.** Read current operating/task guidance for the chosen MCP or frontend lane. Confirm authenticated organization and target app before writing. If the lane is unstated, use the one implied by the request and state it. Reuse discovery unless the target, revision, or contradictory evidence changes.
2. **Preserve the source.** Read the actual HTML, app, and guide, including open states and working interactions. Keep an untouched source/export or saved revision. Edit the intended target. A reference app used to build a guide stays unchanged. State any missing reference evidence.
3. **Use the correct style source.** Check company branding, shared CSS, App Styles and page rules. Reuse existing roles before adding local styles. For imports, preserve the supplied artifact through supported translation and check saved fidelity before further wiring.
4. **Connect one slice.** Read [data and scope](references/data-and-scope.md) before changing data or actions. Inspect real fields, options, identities, and execution scope. Bind values into the approved UI’s existing slots and keep existing copy and structure. Add explanatory paragraphs or extra status rows only when the user asks for them. Keep required feedback compact in the component’s existing status area. Keep remaining demonstration behavior working and distinguish it from real results.
5. **Verify the change.** Follow [verification](references/verification.md): inspect the full receipt, read back saved values, and exercise affected behavior on the actual served app. After live data loads, compare the affected component with the approved design and check that only the controls for that state are visible. For example, Retry should disappear once a list loads. Publication follows the request; it is not implied by this sequence.

## Boundaries

- Never silently remove, disable, grey out, or relabel approved UI to hide unfinished wiring. Never report simulation as an external mutation.
- Preserve platform-owned authentication. Use supported configuration, not replacement credential scripts or auth HTML.
- Stay on supported customer paths. No private APIs, dev login, database edits, or platform patches to make an app test pass.
- Keep technical audit/debug details in delivery notes unless they help the customer make a decision.
- Continue within existing authorization. Ask only for a material missing choice or required permission; this skill does not expand scope.

## Handoff

Report what changed and was preserved, live/demo coverage, and observed saved, published, and served state with the URL or exact blocker. For design work, link the selected guide and name the components, actual classes or shared rules reused and what matched in the rendered comparison. Explain any intentional differences. Separate pending checks from evidence. A platform defect needs an honest report, not stronger guidance or a removed feature.
