# Manufacturing Processes mini-site

A static, responsive learning app for the nine manufacturing process sections. It uses plain HTML, CSS and JavaScript, so it can be published directly with GitHub Pages; no framework or build step is required.

## Files

- `index.html` — home page and detail-view shell
- `styles.css` — AMIC-inspired visual theme and responsive layouts
- `app.js` — card navigation, search, accessible expandable sections and image fallbacks
- `processes.js` — process content, DfM and cost-driver rows, researched tips and source links
- `source-content.md` — the supplied Markdown, retained as the source of truth
- `images/` — add the process images here

## Add the images

Use these filenames in the `images` folder so the cards and detail pages find them automatically:

| File | Process |
| --- | --- |
| `sheet-metal.jpg` | Sheet metal and forming |
| `machining.jpg` | Machining and subtractive processes |
| `casting.jpg` | Casting |
| `moulding.jpg` | Moulding: plastics and polymers |
| `additive.jpg` | Additive manufacturing |
| `joining.jpg` | Joining and assembly |
| `forging.jpg` | Forging |
| `composites.jpg` | Composite manufacture |
| `finishing.jpg` | Finishing and surface treatment |

JPG is the expected extension. If your image is PNG or WebP, either convert it to JPG or change that process's `image` value in `processes.js`. Descriptive alt text is already included per process. If an image is missing, the app displays a branded placeholder.

## Publish with GitHub Pages

1. Upload the contents of this folder to the root of a GitHub repository (keep `index.html` at the repository root).
2. Open the repository's **Settings → Pages**.
3. Choose the `main` branch and `/ (root)` as the publishing source, then save.
4. When the site is published, use the Pages URL as the iframe source in Eurekos.

Example iframe (replace the URL with the published site address):

```html
<iframe
  src="https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/"
  title="Explore manufacturing processes"
  width="100%"
  height="1100"
  loading="lazy"
  style="border: 0; max-width: 100%;"
></iframe>
```

The home page is searchable. Selecting a card opens a process detail view with a sticky **All processes** button and **Close** control. Each process URL has a hash such as `#machining`, so a specific process can be linked directly. The long detail view scrolls inside the iframe if its height is shorter than the content.

## Content and research notes

The supplied process descriptions, examples, DfM considerations, cost drivers and key notes are retained in `processes.js`, structured for readable cards and collapsible sections. The placeholder “industry tips” have been replaced with short practical prompts informed by the professional sources linked in each process's **Further guidance and sources** panel. Confirm any process-specific limits with the relevant supplier; the tips are not universal numerical specifications.
