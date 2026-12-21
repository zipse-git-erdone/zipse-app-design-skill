---
name: zipse-app-design
description: Use for Rewst App Builder design, styling, builds and edits. Find or create the organization's standalone Style Guide and component library, then reuse its working components. Also use for web UI, layout, UX, branding, typography, palettes, imports, wiring and system pages.
---

# Zipse App Design

Start with what the user wants people to accomplish and what they want to preserve or change. Their brief, supplied references, and working product take precedence over the examples here. This skill is self-contained.

## Reuse working components by default

Before building or changing a surface, find the closest working example for the same task in the selected guide. For Rewst, [find or create the guide](#rewst-design-starts-with-the-organizations-guide) first. Matching colors and fonts alone is insufficient.

1. **Inspect the example in use.** Follow the interaction from its trigger through the relevant open states. For a drawer or dialog, open it and inspect the header, content groups, actions, scrolling, dismissal and focus return.
2. **Start with the parts that fit.** Reuse the example’s markup, classes and interaction patterns. Map the app’s real fields and the actions permitted for the current user and record state into those components. Keep structured facts in labeled fields, free text in its own section and history in a separate sequence. Omit groups that have no relevant content.
3. **Explain any gap.** Before adding custom UI, name the specific need the guide cannot meet and explain why. Build only the missing part.
4. **Compare before finishing.** Compare the populated result with the example at normal size in the same viewport and state, including any open panel. Can someone identify the record or task, its state and the next available action without reading a paragraph? Fix anything that obscures them. If the guide or a rendered view is unavailable, say which one and what you could not verify.

## Rewst design starts with the organization's guide

When the user invokes this skill to build, extend or style a Rewst app, **find or create the guide first, then use it**. Follow [the App Builder procedure](references/style-guide.md) before designing the target.

1. Confirm the Rewst environment and organization. Look for **App Style Guide** first, then check other names and drafts for the organization’s existing guide. Inspect candidates. Reuse the approved standalone guide across projects and conversations.
2. If the search is complete and no guide exists, create one dedicated **App Style Guide** draft in that organization from [the full template](assets/preview.html) using [the importer input generator](scripts/guide-package.mjs). Use the exact name **App Style Guide** for the app, home page and banner. Start with the bundled Rewst palette, fonts and marks. The organization determines where to create it. Only change the brand when the user provides that direction. This is part of normal Rewst design work. Preserve the full-width layout, sticky section bar with side-by-side sun and moon buttons directly below the banner, component library and working examples. A local file, a page in the target, or a link to one product cannot substitute for the guide app.
3. Read back the selected guide's actual styles, components and behavior. Use them for the requested app and verify the result against the guide. Share the guide link or app ID and what you reused. A supplied brand reference updates the identity of that same guide when requested. Never reset a customized guide to the starter.
4. Honor explicit limits such as read-only, offline, no new apps or target-only edits. Avoid creating guides for unrelated wiring or ordinary non-Rewst websites. If access, organization scope or an existing match is unclear, resolve that specific gap before creating anything. Publishing and shared organization settings require separate scope.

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

Report what changed and was preserved, live/demo coverage, and observed saved, published, and served state with the URL or exact blocker. For design work, name the guide example, stylesheet and components reused. Explain any custom UI and inferred brand choices. Separate pending checks from evidence. A platform defect needs an honest report, not stronger guidance or a removed feature.
