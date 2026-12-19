# Make the guide useful for the next change

A stylesheet controls appearance. A Style Guide shows the result on real components and tells the next editor where to change it. Create or update the guide when requested. A routine style edit can reuse a screen as its reference.

## Choose the destination first

- **Rewst company guide.** Confirm the organization, brand and intended viewers. Check supplied links and search accessible apps for an existing guide, including names such as Design System or Brand Library. Inspect likely matches and their style source. Reuse the approved guide. If several candidates fit, clarify which owns the design. Limited visibility is insufficient evidence that no guide exists.
- **First guide for a brand.** When asked to build the guide in Rewst and none exists, create a separate app such as `Acme Style Guide` with the complete interactive guide as its home page. Use fictional examples. Keep the source apps and their navigation untouched. An existing guide page can remain in place until a move is requested. Preserve it during migration.
- **Other requests.** For a requested page inside a product, reuse a suitable route or check that the requested path is free. For a website, follow the existing documentation structure. For a preview or read-only request, provide standalone local HTML. A routine product edit needs no new guide app or page.
- **Access and scope.** Keep internal guides restricted to their intended audience. Verify access before sharing. If privacy cannot be established, keep the preview private and identify the gap. Keep publishing, company-wide CSS changes and connecting other apps within the user's request.

## Start from the full template

For the first guide for a brand, copy [the complete interactive guide](../assets/preview.html) into the working project or use its exact source for import. When refining a guide, preserve its customizations. Open the result in a browser. The self-contained template includes interaction scripts, embedded fonts and licenses, and the Rewst brand layer. Read named sections selectively to avoid loading encoded fonts into context. If another agent lacks the asset, provide the HTML attachment. If it is missing, report the gap before claiming fidelity.

- Keep the breadcrumb and theme switch, hero and palette summary, four metric specimens, sticky jump bar, all 21 destinations, section order, and working examples. Retain the full range of tints, fills, inks, live values and contrast pairs. Keep buttons, form inputs, pickers, checkboxes, radio buttons, switches, slider, tables, pagination, pills, avatars, charts, loading states, portal shell, dialogs and drawers. Preserve the whole inventory even when the target app is small unless the user asks for a subset.
- Preserve the Icons destination, size and usage samples, selection, copy action and keyboard fallback. The [icon source](../assets/icons.json) maps each name to an inline SVG. Use the Lucide name shown in the guide. Regenerate the examples from the licensed Lucide package when updating the catalog. Preserve the license in offline exports. Confirm named icons render on the published page because the App Builder catalog is a subset. Use the product’s own icons for an existing identity. Check selected, hover and keyboard focus in both themes. Keep the text label when it disambiguates meaning.
- Rewst is the only included brand. The [official Rewst guide](https://styleguide.rewst.io/) supplies the brand. Keep each copy focused on one identity, without a brand selector. A website, supplied style guide or existing app replaces the brand layer, leaving the guide's layout and interaction coverage intact. Never replace the guide with the source website's navigation or a small demo.
- For a new brand, edit a copy. Use the `skin` style block as the mapping example. Update the page title, brand labels and type specimens directly in the HTML. Map the real palette, typefaces, logo, shades and text pairs in both modes. Update the CSS export, source attribution and examples to match. Keep unrelated brand names out of the delivered default. Preserve the `original` style block, example hierarchy, and scripts where possible. Preserve font licenses. Standalone previews can keep the bundled fonts. When importing, use supported font loading for the target runtime.
- In a Rewst app use current discovery for supported HTML, CSS, font and script owners. Verify both scripts, including the token painter and component interactions, survive translation. If the target cannot host the full guide, provide the complete standalone version and identify the specific limitation.



## Build from the product

1. **Existing design.** Trace representative screens and open states to their components, classes, variables, theme, local overrides, and loaded fonts. Populate the matching slots in the full guide using the real components with sample props or the actual markup and owning styles. Preserve required parent selectors. Mark remaining examples as proposed or guide-only. Do not restyle the app merely to document it.
2. **New design.** Build the first populated screen and the guide from the same brand roles and components. Let the brief determine the product layout. Retain the full guide as the reference for future additions.
3. **Extend a design.** Reuse the closest established role and pattern. If a new color is needed, place it in the existing scale, define its purpose, text pair, states and dark counterpart, then compare it with adjacent colors in the guide and on the target screen. Add the example in the relevant section. Preserve unrelated styles.
4. **Show meaningful choices.** Pair labeled color roles and type specimens with the actual text, surfaces, spacing, and controls they affect. Include one composed example and the relevant [component families and states](surfaces-and-states.md#style-guide-and-states). Show what each is for and where its style is defined. Mark proposals or missing patterns separately. Use fictional data and local interactions so examples cannot submit real actions.
5. **Keep one source.** Connect the guide and the products to the [same company styles](branding.md#one-stylesheet-across-rewst-apps) where authorized. Keep guide layout and demos local. Make the guide's palette, typography and components read the effective roles. Replace template overrides that hide the shared values. Label snapshots with the source, version and refresh steps. Include the guide link and editable source in the handoff so the next project can reuse them.

## Let people adjust the design

For an editable guide, let people preview changes to named roles on examples, compare with the starting point, reset, and export the proposed changes in the project's format. Keep overrides isolated to the preview until an authorized change is applied. Never build a second theme engine just for the guide.

Keep the **Change brand** dialog and its copyable request. For other edit requests, adapt that same handoff. Provide a selectable, copyable request containing the target, affected role or component, desired change, scope, what to preserve, and how to verify. Include the selected values or the user's website reference. Keep credentials and customer records out of it. A copy action only prepares text.

For real Rewst Agent Chat, use the supported block with an existing active agent and eligible signed-in viewers. Confirm the agent can access the target and perform the requested work before describing it as an editor. Embedding chat does not grant authoring access or load this skill. When unavailable, keep the copyable request and explain the gap. Never simulate a successful agent response.

## Prove the connection

When a consumer exists, compare the guide and a real product screen in the same state, viewport and theme. If only the guide exists, mark cross-app reuse unverified. Temporarily change a shared role in an isolated preview and confirm both respond while unrelated roles stay stable. Reset and verify the original returns. Check a local change stays local. Exercise relevant keyboard, mobile, and open states. For an applied change, reload both surfaces and verify persistence and working behavior. Report the guide link, editable source, and whether the result is a snapshot, preview, or applied change.

## Lucide for Rewst

Use Lucide for the bundled guide. The standalone guide embeds the full 0.562.0 browser library for offline search. Its 37 common choices are shortcuts. Preserve search, pagination, copy name, SVG output and license when reskinning. Test a symbol outside the shortcuts in both themes.

Use native names for fixed app controls and local licensed exports for gaps. For a dynamic catalog in Rewst, use External libraries. Read apps_get and preserve all existing entries when calling apps_set_external_libraries. Add this entry only when the full library is needed and permitted. It loads on every app page after publication.

```json
{"kind":"js","url":"https://cdn.jsdelivr.net/npm/lucide@0.562.0/dist/umd/lucide.min.js","integrity":"sha384-FmRlymRnpgjuKyAnwH4DftRjl+RqHOlfcw9k4xcpPyovclg/2RZRrvw7qe1koVCP"}
```

For library-backed placeholders use data-lucide and invoke lucide.createIcons() from Page Script after mount. Repeat when adding new placeholders. Native data-icon uses a smaller catalog. Test the published app and keep meaningful labels if the library fails to load. The example portal uses native names and one official export. Its external library configuration was left unchanged.
