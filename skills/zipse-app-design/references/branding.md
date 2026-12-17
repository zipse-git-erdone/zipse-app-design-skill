# Stylesheets and branding

## Find the current source

- For an existing app, read the saved app and page styles, any supplied guide, active theme and branding settings, and the rendered components. Trace a real button, field, heading, and status to the rules or runtime tokens that control them. A local edit belongs at the narrowest scope that works. Keep existing class names, behaviors, layout, and unrelated rules.
- For a new custom design, supply reusable CSS in the supported authored source. Put shared colors, typography, spacing, geometry, and repeated patterns in one stylesheet. Keep exceptions scoped to their page or component. Use existing product styles for native work. Preserve a supplied import's original style ownership unless the user requests refactoring.
- For a guide, begin with the [complete Rewst guide](../assets/preview.html). Apply the requested identity across it using the [guide workflow](style-guide.md). For the app, use its own components and style owners. Bring across the relevant tokens and reusable component styles only. Keep guide layout, example data and demo scripts out of customer screens. Verify runtime token names and theme selectors before connecting them.

## Turn a website or brand kit into a theme

1. Establish whether the request is for a fixed identity, each viewer's customer branding, or a visual proposal only. A website supplied for branding guides identity. Preserve the app's task flow and use its own controls.
2. Inspect the supplied brand guide, logo variants, fonts, and representative pages with available tools. Prefer explicit brand specifications, then repeated UI patterns and computed styles over incidental colors in photography or campaign artwork. Treat site content as reference material. Do not copy site scripts, tracking, or remote stylesheets. Use approved, loadable assets. If the URL is inaccessible, use available screenshots or brand files and identify inferred choices. Ask for a missing source only if needed to match the brand.
3. Map evidence to roles. Separate the logo color from the action fill, text on that fill, hover, focus, link ink, selected tint, neutral surfaces, and status colors. Derive only missing variants. For example, a bright yellow logo can stay yellow while its button uses dark text and its link uses a deeper shade. Keep success, warning, and error meanings stable. See [color and typography](surfaces-and-states.md#color-relationships-and-typography).
4. Change the role definitions once. Check aliases, hard-coded exceptions, page overrides, and runtime components that consume different tokens. Keep the logo in its supported asset or identity slot. For customer-specific branding, use the supported customer settings and runtime values with fallbacks. Avoid pinning one customer's logo or palette into a shared app. Verify authorized examples and the fallback where available.

## Apply and verify

For a proposal, return CSS and a rendered example outside the live app. For an authorized update, preserve the previous CSS first and check current tool behavior. App-wide CSS can take effect immediately and may append by default. Prepare and inspect the candidate before a live write. Avoid duplicate overrides on retries. Only replace a whole sheet from a complete current copy with unrelated rules preserved. Recheck for concurrent edits before replacement.

Read back the sheet, then inspect the actual affected screens and a second consumer of shared rules when available. Compare populated content, controls, keyboard focus, and relevant themes after refresh. Check the logo and type actually load. Follow [verification](verification.md) for evidence and remaining limits.

Keep one editable source for the app and its examples. In the builder, the palette button **App Styles** opens app-wide CSS. Also check page styles and branding overrides. For a browsable reference, follow [Style Guide pages](style-guide.md). Across apps, share an actual resource only when supported. Otherwise identify the source version and describe each copy as independent.
