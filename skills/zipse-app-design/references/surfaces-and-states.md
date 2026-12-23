# Surfaces and states

Read the sections relevant to the change. Inspect source and rendered reference at matching viewports, including open states.

## Establish what can change

Use the user's requested outcome and supplied design as authority. Inspect the current app and reusable styles before proposing a direction. When references conflict, prefer the explicitly chosen reference; otherwise use the closest established pattern and state the assumption. Ask only when the conflict materially changes the result.

| Situation | Design decision |
| --- | --- |
| Existing design, local adjustment | Reuse its visual language and component patterns. Change the requested property at the narrowest appropriate scope and inspect its neighbors. Check other consumers before changing shared styles or tokens; do not reopen the whole palette or type system. |
| New design or requested redesign | Infer audience, task, tone, and brand constraints from the brief and assets. Choose one coherent direction and establish its reusable roles through a representative screen. A festival theme can inform imagery and display type without making every control compete for attention. |
| New capability in an existing design | Map the new need to existing roles and components first. Add only the missing pattern or role, derived from the same visual language; inspect old and new together and record the extension. A new feature is not permission to restyle unrelated screens. |

These are decisions within a task, not separate approval stages. A new page can preserve the shell while extending its components. For Rewst, follow [guide setup](style-guide.md#first-use-and-brand-changes) when no guide exists. For a new standalone website without a reference, state the direction you inferred from the brief and proceed within scope.

When establishing or extending a reusable pattern, pair the [working stylesheet](branding.md) with a rendered example using those same rules. The actual screen can serve as the example. Record the visual intent, component markup, states, and intentional additions in the existing guide or handoff. A local adjustment using existing patterns needs no new guide entry.

## Preserve the design

Reuse actual classes, tokens, and interaction patterns. Match typography, spacing, density, icon style, radii, borders, elevation, and hierarchy. A matching drawer also preserves placement, width, header/footer rhythm, overlay, scroll ownership, dismissal, and focus entry/return. Recoloring a generic modal is not a match.

For tables, choose the closest example in **Data tables**. The starter uses a searchable roster for records, a top-aligned matrix for longer text and a compact role comparison for permissions. Preserve the approved guide's treatment. When unspecified, use one neutral row surface, a distinct header and fine dividers. Reserve color for actions, selection and meaningful status differences. Label a whole sample dataset once. Align comparable numbers to the right with tabular figures. Match loading columns to loaded columns. Wrap prose, keep short values intact and contain horizontal scrolling inside the table.

Judge the whole page at normal scale. Badges, announcements, shadows, and focus rings must not overpower the content. Numeric contrast alone is not a design verdict. Preserve keyboard usability, labels, and visible compact focus.

For a separately requested app import, inspect active behavior first. Branding references are never app imports. For approved imports, use the supported import/translation path and let the platform derive adapters where supported. Do not replace polished HTML with a native template. Identify lost interactions from diagnostics and saved readback; repair through the same lane or report the unresolved translation defect. While an interaction remains unresolved, wire only independent slices that cannot affect it. A matching shell is not a faithful functional import.

## Visual hierarchy and use of space

Treat the following as defaults for new decisions. Preserve intentional patterns in the chosen reference. If a request changes one of them, follow that direction within its scope.

- Start with the user's immediate decision or action. Name the first three things they need to see in order. Use heading scale, type weight, contrast, alignment, and proximity so the normal-size composition leads the eye in that order. Check what still stands out when you squint. Use the app's type scale and spacing for related elements. Give related items tighter spacing and give changes in topic a clearer gap. Keep labels and values aligned so readers can skim down the same edges. At normal size, scan just the headings, status labels, and buttons and check that they tell the story without requiring a full paragraph read. [NN/g on visual hierarchy](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/)
- Give the first view room for the page or record identity, decision-critical facts, and the primary available action. Use one filled action per decision group. Group a state or deadline with the action it informs. Use text or a compact badge for short facts. Use a card or strong fill only where it clarifies grouping, urgency, or an action. Merge duplicate headings and omit empty rows. Keep unknown values visible when they affect the decision. Use counts and metrics when they support a decision or filter.
- Use the available width for comparisons and flexible grids. Keep long prose in a comfortable reading column. Let names and decision-critical values wrap before truncating them. When space runs short, stack related fields together and keep labels next to their values.
- Give a drawer a clear title for its purpose. Group controls and information by the task they support. In a record view, keep identity, relevant status and the next permitted action easy to find. Preserve the guide's scrolling region and keep the close control reachable when content wraps.
- Inspect the served surface at its normal size. Compare the observed first three reads with the intended order. Check a representative long title, missing data, an unavailable action, and a narrower width when the layout changes. Verify that inline facts stay legible, the action stays easy to find, and the drawer's keyboard dismissal and focus return still work. For a small edit, check the affected region and adjacent elements.


## Color relationships and typography

- **Compose the palette as a system.** Usually start with a neutral foundation and deliberate accents whose undertones and saturation work together. A color-led foundation is appropriate when it serves the requested direction and keeps content legible. Pure neutrals and subtly tinted neutrals are both valid; tinting every surface is not required. Decide where strong color earns attention and where quiet surfaces support reading. Inspect the actual proportions of fills, imagery, badges, charts, and actions together: individually attractive swatches can still compete on a page. A proven palette can provide a useful starting point, but adapt it to the supplied brand and task. [Radix palette composition](https://www.radix-ui.com/colors/docs/palette-composition/composing-a-palette)
- **Extend by role before hue.** Reuse an existing token or a compatible tonal variant when it serves the new need. Introduce a new hue when meaningful category distinction, data visualization, or the intended visual direction calls for it. Define its purpose, foreground/background pairs, applicable interaction states, and supported theme variants. Preserve existing status meanings; decorative/category colors must not imply success, warning, or failure accidentally. Add the role without globally changing an established token to fix one component. Keep purposeful avatar, chart, and KPI variation. For charts, check that readers can identify categories or series without hue alone, using direct labels, markers, or patterns as appropriate.
- **Check readability separately from harmony.** Check actual text/background pairs, including tinted badges and selected states, against applicable WCAG AA contrast: 4.5:1 for normal text and 3:1 for large text. Check meaningful control boundaries, focus indicators, and essential chart marks against applicable non-text contrast requirements (3:1 against adjacent colors); do not treat inactive controls or logos as ordinary text. Pair status colors with labels, icons, or another cue. Passing contrast does not establish palette harmony. [Text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html), [use of color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)
- **Give typography consistent roles.** Reuse or establish a small coherent set for display/headings, body, labels/controls, and supporting metadata, with intentional family, size, weight, and line height. Expressive display type can coexist with readable task-focused forms and tables. Avoid adding a font or arbitrary size for each new component. Verify the intended fonts and weights actually load, and check fallback behavior, long names, narrow widths, and zoom for clipping or loss of hierarchy. [Carbon typography strategies](https://www.carbondesignsystem.com/building-blocks/foundations/typography/style-strategies)
- **Resolve problems in context.** Before spreading new styles, render a populated slice containing the dominant surfaces, text, main action, and representative status/selection states. For an extension, include adjacent existing components. Inspect normal-size pixels, not just CSS values. Identify the failing relationship—competing emphasis, clashing undertones, excessive saturation, weak hierarchy, or illegible type—and repair it specifically. Cycling through unrelated palettes is not a diagnosis.

## Dropdowns

Use the shared select control. Center one chevron vertically with the same inset as the leading text. In the guide, the 20 px icon sits 14 px from the trailing edge with 12 px of clear space before it. Reserve that space in the label padding. A native select needs an explicitly positioned arrow if the browser places its own against the edge. Keep the native fallback usable and avoid duplicate arrows. Check the longest label, focus, open state and keyboard selection on desktop and at phone width.

## Style guide and states

Use rendered reusable examples that identify required markup/classes, styles/tokens, and behavior, aligned with the working reference above.

For a complete guide, retain the entire [working template](../assets/preview.html). Use this checklist to map the product's real patterns into it. For a scoped change, update only the affected patterns.

| Family | Examples |
| --- | --- |
| Inputs | Inputs, checkboxes/checkmarks, radios, switches |
| Choices | One- and two-line pickers, search results, selected/no-result states, dependent choices |
| Actions and signals | Buttons, status pills, icon-bearing KPIs and notes |
| Collections | Tables, sorting/filtering, pagination, record openers |
| Overlays | Menus, modals, drawers, dismissal and focus behavior |

Cover each component's applicable loading, empty, error, pending, success, validation, disabled, and responsive states. Check wrapping, overflow, table readability, and drawer width. Genuine disabled conditions are valid; unfinished integration is not an excuse to disable approved UI.

Follow [safe verification](verification.md#safe-verification) for every interaction. Test the full task in an isolated demonstration. Give controls clear names and visible keyboard focus. Keep important actions available without hover. For forms, preserve entered values after a recoverable error, explain the fix near the field, and prevent unintended duplicate submissions. Check that the result is visible and that users can return to where they were without losing their place.

Mark guide-only examples honestly. For [cross-app styling](branding.md#one-stylesheet-across-rewst-apps), verify that the intended viewer loads the shared rules. A CSS class alone does not provide another app’s component markup or behavior.

## Branding and themes

Use the intended brand and supported identity settings. Distinguish a fixed app brand from [customer-specific branding](branding.md). Preserve purposeful avatar colors and KPI icon/note variation. Handle missing or loading identity without presenting sample people as real users.

Supported light and dark themes should feel like the same app: deliberate background, shell, card, raised panel and overlay levels, with readable foregrounds and borders. Derive each theme's pairs rather than inverting colors mechanically; avoid arbitrary replacements and glowing controls. Check changed colors, logo variants, form controls, and overlays in each supported theme; switch themes and refresh. Do not add a new theme solely to complete this check.

Inspect how the actual surface applies and persists theme and branding. Builder preview, app frame, auth and system pages may differ; do not copy theme attributes between them without evidence.

## System pages

Use the selected guide for components and the target app for layout. Inspect the app’s first screen, actual global header or sidebar, spacing and responsive behavior. Reuse the approved logo treatment, surfaces, type, fields, buttons, focus rings and loading examples. Check which styles actually reach each route, including signed-out views.

| Page | Design for the visitor |
| --- | --- |
| Sign in | Identify the app and organization immediately. Put one clear sign-in action in a familiar panel. Preserve all configured access methods, validation and recovery paths. |
| Email code | Keep the sign-in layout stable. Explain where the code goes, retain the account switch and leave room for errors and pending states. |
| Access denied | Explain the access issue briefly and keep the platform’s account-switch action visible. Avoid revealing details of restricted resources. |
| Page not found | Identify the app, explain that the page is unavailable and provide one safe way back to the verified app entry. |
| Loading | Give a soft preview of the screen about to appear. Keep the status sharp, readable and announced once. |

**Build the loading preview from empty geometry.** Recreate the shell silhouette, content width, heading position and major blocks at their real breakpoints. For a dashboard, match its metric grid, table rows and chart area. For a form, match its field groups. If one loader covers several destinations, show the shared shell and common structure. Keep the transition stable as the real UI replaces it.

Use the guide’s low-contrast skeleton shapes. Apply a light blur to the whole background layer, including the header, side rail and footer. Keep the foreground status and indicator crisp. Give the decorative layer `aria-hidden="true"` and no controls, links or focus targets. Rewst can reject the HTML `inert` attribute. Respect reduced motion. Never place screenshots, real records or personal details behind a blur.

**Check the full frame.** The editor may add the global shell outside the authored page. The visitor should see one soft silhouette, with no separate sharp header or working navigation. When needed, use a full-viewport loading root with its own opaque background. Scope it to this page and keep the app’s real navigation intact. Keep `data-app-shell` out of system-page markup. If Preview rejects an injected shell, compare the saved source with the canvas and report the preview limitation separately. Never claim that the served page works from the canvas alone.

### External agent workflow for system pages

1. Read the connected App Builder system-page documentation and `apps_get.systemPages`. Record each page’s path, stored draft, enabled state and published version. Check for existing customization before writing. Stock defaults can look different from the app.
2. Edit existing drafts in place. Where supported, use `apps_add_page` with the exact reserved path and title returned by discovery for a missing page, then save the design through the supported page editor or `apps_update_page`. Keep draft creation separate from activation. **Enable can publish immediately.** Avoid reset or enable as a shortcut to editing. If a capability is unavailable, state the specific gap and the supported editor path.
3. Use only allowed system-page blocks. Preserve one locked Sign-in box on sign-in, email code and access denied, and none on loading or page not found. Configure supported text, color, width and radius through the box. Leave credential fields, validation, access and session behavior to Rewst. Keep scripts, data sources, libraries, working navigation and private app content out of these pages.
4. Read back the saved structure, styles and box count. Compare each draft with the guide and target at normal and phone widths in supported themes. Inspect the rendered logo fallback, native labels, hints, links, focus and long messages against their actual backgrounds. Check the transition from skeleton to page. Follow [safe verification](verification.md#safe-verification) for any sign-in, code delivery or sign-out. Publish or enable only with explicit authorization. Report what viewers still see, what was previewed and what remains unverified.
