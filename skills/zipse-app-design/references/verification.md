# Saved state and served behavior

After writes, verify what the change could affect. A small component edit does not require a whole-app audit.

## Receipt and readback

Read warnings, blocking diagnostics, preservation/provenance outcomes, unconfirmed fields, and repair guidance. Field names vary; flags such as `committed:true` or transport success alone are insufficient.

Read persisted state separately from the response echo. Compare changed values against the candidate and preserved HTML, styles, navigation, bindings and interactions against the baseline. Preserved HTML does not prove preserved handlers.

**If `saveReverted:true` or readback shows the candidate was discarded, the change is not saved.** Say "candidate reverted; change not saved." Publishing the retained old revision does not make the fix live. Keep the known-good state, repair narrowly on the same app through current supported guidance, and read back again. Do not bypass preservation, force publish, strip wiring or weaken the design to obtain a clean receipt.

An advisory warning may leave the save intact; inspect its consequence. If a suggested call conflicts with the schema or a focused retry repeats the same boundary, stop repeating it, retain evidence, and report the contract gap. Reopen discovery only as needed to resolve that contradiction.

## Separate the states

| State | Evidence |
| --- | --- |
| Saved | Persisted readback confirms intended values and preservation |
| Enabled | Relevant setting reads back enabled |
| Published | Publication/manifest references the intended revision |
| Preview-rendered | Candidate rendered in preview; no proof of the public route |
| Actually served | Intended revision/configuration observed at the real runtime URL |
| Behavior verified | Requested interaction exercised there, including downstream effects |

Report only observed states. Follow each setting's write semantics. An organization’s [App CSS](branding.md#one-stylesheet-across-rewst-apps) reaches eligible viewers on reload. A change to an app’s Use customer branding setting or a new stable CSS asset version requires that app to be published. Read back each independently. Do not publish just to fill this table. Unavailable checks remain unverified, neither passed nor automatically defective.

## Inspect visual quality

For new or extended visual patterns, inspect a representative populated render before spreading the pattern. A preview can establish early appearance evidence; final verification still uses the affected served surface. Compare with the chosen reference and neighboring unchanged components at normal size: does the intended reading order hold, do accents and status fills support it, do old and new elements belong together, and is typography legible and consistent? Check relevant states, narrow layouts, and supported themes in proportion to the change. Fix the specific mismatch and inspect again.

A screenshot counts as appearance evidence only when actually viewed and judged. Use measurements for legibility and visual inspection for composition and harmony. If the render differs, compare the original, saved styles, and served result in the same state. Check which rule wins and which font actually loaded. If visual inspection is unavailable, report appearance as unverified.

## Verify data-only changes against the design

Use the same app route, visual state and representative widths before and after the change. Compare the saved markup and style rules around each affected visual, then inspect populated renders for wrapping, clipping, card heights, chart geometry, and progress fills. Exercise relevant zero, missing, bounded and long-label cases without altering customer data. Verify visible values against the scoped source result. When the affected design appears in a printable report or PDF, generate a fresh export from the served revision and inspect the affected pages at the same paper size. Report export and browser outcomes independently when a check fails or cannot run.

## Exercise affected behavior

Use the actual served app, with matching viewports and normal-scale comparison to the reference:

| Changed area | Check |
| --- | --- |
| Visual/component | Composition, hierarchy, neighboring behavior; relevant themes and responsive states |
| Drawer/modal/menu | Open, cancel and reopen, verify field values, save an authorized example and return. Escape closes the innermost open menu first. Check focus return, backdrop removal and underlying controls. |
| Chart | Confirm the saved native option and served ECharts output. Hover or tap a value, test legend toggles and any drill-down, then check totals, theme switching and narrow widths. Apply and clear linked filters. Confirm the results change while the chart stays in view and keyboard focus stays on the control. Reload with dark mode selected and check labels and colors again after the data settles. For bound data, verify a refresh and empty state. |
| Table/list | Correct identity after sort/filter/pagination/refresh; detail hydration, empty/error states |
| Form/action | Validation, pending, real success/failure, external resource readback and refresh |
| Theme/branding | Light/dark, switching and persistence after refresh, logo/assets, real user/org values |
| System pages | Affected real routes, configuration and enablement, preserved auth behavior with authorized access |
| Navigation | Changed routes, back/forward and deep-link refresh |

A static mockup, screenshot, preview, network 200 or publish receipt is not proof of runtime behavior. If the served app is inaccessible, report the URL and exact blocker without claiming completion. Never use private recovery paths to turn a customer-path failure into a pass.

Classify from evidence: agent mistake, guidance gap/contradiction, implementation defect or harness limitation. Keep unknown causes explicit. Correct agent mistakes within scope; report product defects for separately authorized work. Documentation cannot fix a runtime defect.
