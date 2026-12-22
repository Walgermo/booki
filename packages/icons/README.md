# @booki-aui/icons

Booki's icons for accounting UI: duotone line icons on a 24 grid with a 1.5
stroke, drawn for 16 and 20 px. They draw in `currentColor`, so they take the
colour of the text beside them, in the light and the dark theme alike.

Browse and search them, and copy an import, at [booki.dev/docs/icons](https://booki.dev/docs/icons).

## Customer due diligence

Use `shield` for the AML/KYC overview, `risk-matrix` for the risk assessment, and
`fingerprint` for identity verification. Find specific icons for ownership,
political exposure, declarations, evidence reuse, AML reports, monitoring and
sanctions in the [coverage catalog](./COVERAGE.md).

## React

Import the icons you use by name; a bundler brings in only those.

```tsx
import { BanknoteIcon, BankIcon } from "@booki-aui/icons/react"

<BanknoteIcon />                                         // 16 px, decorative (aria-hidden)
<BankIcon size={20} aria-label="Bank account" role="img" /> // when the icon alone names a control
```

`<Icon name="banknote" />` takes the name as data (from a config or an API), but brings every
icon into the bundle. Names are typed (`IconName`), so a wrong one fails the typecheck.

## Any framework

```ts
import { iconSvg, iconNames } from "@booki-aui/icons"

element.innerHTML = iconSvg("banknote")     // a complete <svg>, 16 px
element.innerHTML = iconSvg("banknote", 20)
```

`iconSvg` throws on an unknown name and lists the names. The plain files are at
`@booki-aui/icons/svg/<name>.svg`.

## Attachments and file pickers

Use `FileIcon` for a browser `File` or the same `{ name, type }` metadata. It
includes only the ten file-family icons and accepts the standard icon props.

```tsx
import { FileIcon } from "@booki-aui/icons/react"

<FileIcon file={{ name: "statement.pdf", type: "application/pdf" }} size={20} />
```

In any framework, `getFileIconName` from `@booki-aui/icons/file` resolves PDF,
text and Word documents, spreadsheets, slide decks, images, video, audio,
archives, and code or structured text. It picks a recognized extension first,
falls back to MIME type, then returns `document` for anything else. It uses
metadata for icon display and does not validate file contents.

```ts
import { iconSvg } from "@booki-aui/icons"
import { getFileIconName } from "@booki-aui/icons/file"

element.innerHTML = iconSvg(getFileIconName({ name: "ledger.csv" }))
```

## Changing or adding an icon

The sources are in `source/` (geometry only, one SVG per icon; shared shapes in
`source/parts/`). The style is set once in `icons.yaml` at the repository root.
Add a new icon to `categories.json`, then from the repository root:

```bash
pnpm icons
```

That checks the drawings, builds the SVG files and writes `lib/` and `COVERAGE.md`; commit them
with the source. It needs nothing beyond the repository. `pnpm test` fails if any of them is out
of date with the drawings.

A source is a flat `<svg>` of shapes with no colour, stroke or transform; the build adds those.
`data-role` says what a shape is:

| `data-role` | The shape is |
| --- | --- |
| none | a line |
| `silhouette` | the closed outline of the body, tinted under the lines |
| `detail` | a line inside the body |

On the `<svg>`, `data-aliases` holds the search words and `data-style="filled"` makes a solid icon.

The check stops the build when a source holds more than geometry, has no silhouette, leaves less
than the padding, or uses an angle or a `<rect>` corner that `icons.yaml` does not list. Where the
object needs an exception, give the reason on the `<svg>`: `data-waive-angle`, `data-waive-radius` or
`data-waive-silhouette-missing`. The gaps between lines, the amount of detail and what the icon looks
like are for a person to judge: view it at 16 and 20 px beside its neighbours, light and dark.
