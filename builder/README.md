# BuildWithBasit — local preview release
This is an original Figtree / blue / turquoise visual editing workspace integrated into the three former educational service cards. It runs without an account or backend. It does not publish content.

## Run
Open the enclosing portfolio folder in VS Code and start Live Server on index.html (not file://, because ES modules require HTTP). Click Build with me or Free build in the Services section. The full editor is also available at /builder/.

## Workflow
1. Choose a layout preset; multiple sections and nested containers are supported.
2. Select a container; drag a widget into its drop target or click a widget to add it. Use Navigator or the selected item's up/down, duplicate and delete controls. On mobile use the bottom toolbar and tap to insert.
3. Select Widgets to edit content, Style for typography and appearance, Layout for spacing/positioning. Desktop, tablet and mobile each have their own overrides. Use Normal/Hover for styling. The custom Google Font field accepts a family name; external font availability depends on network and font provider.
4. Preview, run the basic rule-based health checks, copy the HTML snippet, download a full HTML document, or save the project JSON. Drafts are stored locally; export JSON to preserve them beyond browser storage. Guided projects are randomly selected curated recipes, not an AI integration.
5. Paste the HTML snippet into an Elementor HTML widget and preview it. The copy is scoped and does not rely on the editor. Host policies can restrict external fonts/media and inline event handlers; demo forms validate locally and do not actually send data. Preview documents include a small BuildWithBasit attribution; copied embed snippets do not.

## Performance
The homepage downloads only launcher CSS/JS. The editor, renderer, editor styles and external fonts are requested after explicit launch. No new framework dependency. The previous three demo scripts' code was removed; other portfolio interactions remain. Compression estimates are not deployed network measurements. PageSpeed scores must be verified after deployment.

## Verification
Run `node tests/builder-model.mjs` from the portfolio root. This verifies model operations and markup structure using a CSS.supports shim; it is not a browser layout test. Syntax checked all JS changed in this release. The local Chromium executable was missing, and the separate browser could not reach the local server; real browser interaction, actual Elementor deployment, Safari/Android and Lighthouse verification remain pending.

## V2 usability update
- Guide and tip now share a non-overlapping help dock with a collapse control. SVGs have explicit dimensions.
- Section editor handles expose drag/drop insertion positions, up/down movement and a section actions menu. Section controls never appear in generated HTML.
- Right click on the canvas opens an editor menu. Copy, cut, paste, duplicate, edit tabs, style clipboard, movement and deletion use the existing history. Native text input menus are preserved. Keyboard copy/cut/paste/duplicate and Context Menu / Shift+F10 are supported.
- Direct editor startup presents a simple guided or independent choice. The section chooser includes four editable starter designs. Guided actions build inside a dedicated section.
- Brand icon (Blueprint B) is SVG; homepage launch remains lightweight and the whole workspace is on demand.
- `node tests/builder-startup.mjs` validates initialization and onboarding with a DOM shim. Neither this nor the model checks is a real browser test. Browser visual QA, touch drag and PageSpeed measurements remain pending.
