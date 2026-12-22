# Data, actions and organization scope

Read when changing data bindings, integration/workflow use, or actions. For a visual edit, preserve unchanged bindings. Inspect possible side effects before interacting, following [safe verification](verification.md#safe-verification).

## Inspect before wiring

Reuse suitable installed integrations and existing workflows. Read current schemas, provider-backed choices and real run/output evidence. Missing operations warrant supported discovery, not immediate connector replacement. Use current official provider documentation for unresolved upstream questions.

Map visible fields to actual response paths. Check envelope, pagination, nulls, types, IDs, enums, relationships and required choices. Never invent priorities, requesters, statuses or generic fields. Refresh dependent options when their parent changes and clear invalid selections.

Keep approved columns, density, icons and record openers. Use stable record identity across sorting, filtering, pagination and refresh. Fetch full detail when it needs fields absent from the row, with pending/error states. Derive paths, selectors and bindings from saved state and proved contracts; use supported adapters rather than historical schemas.

## Dashboard and component checklist

Confirm the current App Builder playbook and relevant component contract before writing markup. Read the organization's matching example and its saved configuration. Start from the working example’s structure, classes and interactions. Preserve the parts that fit as you connect supported App Builder components and bindings.

| Component | Implementation and check |
| --- | --- |
| KPIs and progress | Bind the value, unit and denominator. Match the dataset, date range and filters. Clicking a metric should return the matching records if it offers drill-down. |
| Tables and lists | Check the supported table or repeater and row actions. Keep the data binding, row identity, sorting, filtering and pagination together. Verify totals beyond the first page. |
| Inputs, forms and actions | Use the supported controls, option sources and action bindings. Check validation, pending, success and failure with both keyboard and pointer. |
| Charts | Start from the guide's **View ECharts option**. Keep data, axes, legend, tooltip, emphasis and colors in the option. Size the host explicitly and let App Builder initialize and resize it. |

### Apache ECharts

Read the connected **Tables, charts and filters** guidance for the active lane. Use a single editable `data-echarts-option` per chart. Keep the surrounding card and filters outside the plot. The offline preview's library and initialization are for the file only. Do not ship another ECharts script, call `init` in the app or substitute a drawing, even for a prototype. Decorative artwork and icons can still use SVG.

For example, with a confirmed array of objects like `{"name":"Incidents","value":660}` at `CTX.metrics.byType`, use a sized host and a direct data binding.

```html
<div class="request-mix" data-echarts-option='{
  "aria":{"enabled":true},
  "tooltip":{"trigger":"item","formatter":"{b} · {c} ({d}%)"},
  "legend":{"bottom":0},
  "series":[{"type":"pie","radius":["45%","70%"],"center":["50%","42%"],
             "data":"{{ CTX.metrics.byType }}"}]
}'></div>
```

Set the host height in App Styles, for example `.request-mix { width: 100%; height: 292px; min-width: 0; }`. Use the guide's palette and check both themes. For a demo, substitute literal sample arrays and label the data. For a trend, use aligned category and numeric arrays, axis tooltips and explicit units. Bind verified paths directly in axis `data`, series `data` or `dataset.source`. Group records before charting. Keep any existing external legend, totals and keyboard-accessible filters in sync with that same series.

Keep chart interactions in place. Use the native legend to show or hide series and categories. If a chart also filters a table, update the rows and page number without moving focus or scrolling to the table. Keep the same control available to clear the filter. Reserve scrolling for an explicit navigation action such as **View results**.

Preserve an existing supported `data-chart-config` with its source, keys and presentation. An isolated `echartsOption` inside a source-less config can leave a blank chart. For an older guide with static diagrams, use the bundled Charts section as the implementation reference and the organization guide for styling. Update the saved guide itself only within scope.

## Wire existing metrics and charts

For a data-only change, keep the existing card, chart or progress bar as the visual owner. Bind data through its existing value, series, labels or fill inputs. Preserve its markup, stylesheet, layout, renderer, units, scale, legend and interactions unless a proven data requirement needs an approved change. When the approved visual is drawn from sample values, use the same visual structure and update its data-dependent geometry. Show measured zero as zero. Keep missing data, an unverified denominator or unavailable history distinct from zero. If a value overflows or a chart cannot represent the result, surface the specific issue before changing the design.

For each business metric, identify the source, customer scope, reporting period, unit and calculation. Seed only when needed, with specific approval for that write to an isolated test target, with recognizable, repeatable fixtures and separate provenance. Keep those fixtures out of customer aggregates. A real connector can return demo records, so verify whether the underlying records are customer evidence, demo fixtures or reviewed manual inputs before labeling the result.

## Preserve demonstration behavior honestly

Keep approved sample interactions until replaced by a proved live slice. Record demo, connected, blocked and verified coverage in delivery notes; do not add technical connectivity banners or silently relabel UI. Keep simulated records/results distinguishable from real ones. If the approved presentation would imply a real submission, resolve that product choice before exposing mixed demo/live behavior; preserve the existing simulation meanwhile.

Demo actions do not mutate real targets. Once wired, pending, success and failure must reflect the actual action, never canned success. An unconnected production action remains an open requirement, not grounds to quietly remove it.

## Enforce organization scope

A shared portal uses the signed-in user's permitted organization through supported server-side execution scope, mappings and authorization. Authoring access is not runtime viewer access. Browser IDs, client filters and `USER.role` visibility alone are not security.

| Change | Required scope work |
| --- | --- |
| Visual edit on unchanged bindings | Preserve existing scope and workflows; do not detach or rebuild them. |
| New data/action attachment or changed org/record inputs | Verify the execution principal, target org, integration mapping and server authorization. Limit cross-organization tests to explicitly approved isolated test organizations and fixtures. Follow [safe verification](verification.md#safe-verification). |
| Missing fixtures | Distinguish contract evidence from unexercised isolation checks. Name the missing fixture; do not probe unrelated customers or detach working workflows. |
| Unknown or insufficient execution scope | Do not add the new attachment until scope is established. Report an evidenced isolation defect promptly; platform authorization repair requires separate scope. |

An owner-scoped workflow with broader access is unsuitable until the supported contract enforces viewer scope. Inspect callers before changing shared workflow contracts. Prefer compatible reuse or a separately scoped adapter/workflow within the request. Cloning alone provides no isolation.

## Verify external mutations

Inspect required fields and relationships. Follow [safe verification](verification.md#safe-verification) and require an explicit yes per execution, including retries. Provide validation, pending, success and error states. Keep credentials/secrets out of URLs, tool arguments, logs, screenshots and displayed results; use supported credential storage and inspect outputs before binding them.

A toast or local row insertion is not external success. Read back the resulting resource through the supported path and verify the UI after refresh. After timeout or uncertain success, reconcile run/resource state before retrying to avoid duplicates. If safe reconciliation is unavailable, stop that mutation and report the blocker.
