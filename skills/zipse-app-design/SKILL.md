---
name: zipse-app-design
description: Use for app and website styling, page layout, visual hierarchy, usability, UI and UX design, company-wide stylesheets, standalone Style Guide apps, brand matching, typography, color palettes, and extending an existing theme. Also covers Rewst App Builder builds, imports, updates, wiring, and system pages.
---

# Zipse App Design

Start with what the user wants people to accomplish and what they want to preserve or change. Their brief, supplied references, and working product take precedence over the examples here. This skill is self-contained.

**Scale the work to the change.** A drawer styling edit needs its reference and relevant served checks, not a new design system or a fresh audit of unchanged authorization. Customer-agent auditing is a separate requested task; its workflow is not included here.

## Design and interaction

For visual work, use the relevant parts of [surfaces and states](references/surfaces-and-states.md). For a brand, website reference, or reusable CSS, use [stylesheets and branding](references/branding.md).

### Preserve identity and edit the copy

Use the established product name, logo, colors, type, icon family and voice unless the user requests a change. Check the existing app and supplied assets first. A layout reference supplies relationships. Its brand and example content belong to that reference. Continue the existing icon family. Use Lucide for Rewst. Keep the full searchable Lucide catalog in standalone guides. Default to Lucide for new surfaces. Check the target icon picker or supported names first. Prefer native names and installed Lucide components. For offline guides or missing named glyphs use [official Lucide exports](assets/icons.json) with [license](assets/LUCIDE-LICENSE.txt). Avoid invented paths and mixed families. For dynamic catalogs see [External libraries](references/style-guide.md). Keep symbols consistent across navigation, actions and status. Name icon-only controls.

Write only what helps the visitor decide or act. Prefer precise labels, values, status, consequences and recovery. Remove instructions that repeat the controls and implementation notes from customer screens. Keep necessary limits, safety notices and unsaved or simulated outcomes explicit.

### Design the whole screen

For a new screen or substantial redesign, read [Visual hierarchy and use of space](references/surfaces-and-states.md#visual-hierarchy-and-use-of-space) and [Inspect visual quality](references/verification.md#inspect-visual-quality). Apply them even when a stylesheet or complete guide already exists.

1. **Plan the visitor’s path.** Name the first three things they should notice, in order, and what they can do next. Decide which work belongs together, what appears only after a selection, and what deserves its own destination. Use a reference to identify why the composition works. Carry those relationships into the current task. Leave behind unrelated features, branding and page structure.
2. **Prove one populated view.** Before repeating a pattern or calling a single screen finished, inspect a normal-size render with realistic content. Scan only headings, values, statuses and controls. Can a first-time visitor recognize the context, compare what matters and find the next action? Open the main task. Check whether its controls sit near the information they act on and whether the user can return without losing context.
3. **Revise from what you see.** Compare the actual first three reads with the plan. Fix competing emphasis, awkward gaps, buried actions and repeated destinations. Keep intentional breathing room. Do not invent widgets, metrics or navigation to fill space. Recheck the result at a narrow width and with fewer actions or less data when relevant. A passing workflow or matching palette proves only that part of the work.

At handoff, briefly identify the populated and open states inspected, one concrete design observation and its outcome. If you could only inspect source, give a provisional critique and leave visual readiness unverified. Reserve a demo-ready design verdict for a rendered screen you have actually inspected. Keep small edits scoped to the affected region.

### Preserve and extend existing work

Follow the main task through action, feedback, recovery and return. Preserve working flows and check keyboard access. Extend the existing stylesheet, keeping reusable patterns together. For dropdowns, match the template’s inset arrow and check the longest label at phone width. Compare affected screens with their reference at the same viewport and state. Use the relevant [branding guidance](references/branding.md) for new or extended visual roles.

### One company guide

**In Rewst, default to one standalone Style Guide app per company and brand.** Before building or extending an app, look for its approved guide and [shared stylesheet](references/branding.md#one-stylesheet-across-rewst-apps). Reuse them across projects. Keep app-specific layout and exceptions local. A request to build or style one app does not authorize creating another app or changing the company brand.

When asked to create a guide, follow the [guide workflow](references/style-guide.md). In Rewst, reuse the existing guide or create a dedicated app if missing. For websites, follow the project’s documentation structure. Make an in-app guide page only on request. For a preview, work locally. For a new identity, start from a clean copy of the [full Rewst template](assets/preview.html). Keep the layout, sticky navigation, Light/Dark switch, full color scales, icons, controls and interactions. Apply one brand per guide. Preserve the original template and other brands.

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

Report what changed and was preserved, live/demo coverage, and observed saved, published, and served state with the URL or exact blocker. For design work, identify the stylesheet and reusable example, their scope, and any inferred brand choices. Separate pending checks from evidence. A platform defect needs an honest report, not stronger guidance or a removed feature.
