# @booki-aui/angular

Experimental native standalone directives for Angular 21 and 22. Booki generates
the directives from the same accounting and audit primitives used by its other
framework adapters.

## Install

```bash
booki_version=$(npm view @booki-aui/angular@latest version) &&
ui_sdk_version=$(npm view "@booki-aui/angular@$booki_version" peerDependencies.@ui-sdk/core) &&
pnpm add --save-exact "@booki-aui/angular@$booki_version" "@booki-aui/styles@$booki_version" \
  "@ui-sdk/core@$ui_sdk_version" "@ui-sdk/angular@$ui_sdk_version"
```

Import Booki’s styles in the app’s global stylesheet.

```css
@import "@booki-aui/styles";
```

## Render a control

Import the directives into a standalone component. The root uses
`booki<Control>`, and each child uses `booki<Control><Part>`. Inside the root,
assign each repeated part its primitive key through `[value]`.

```ts
import { Component, signal } from "@angular/core";
import { AmountField, AmountFieldCurrency, AmountFieldInput } from "@booki-aui/angular/amount-field";

@Component({
  selector: "app-invoice-amount",
  imports: [AmountField, AmountFieldCurrency, AmountFieldInput],
  template: `
    <div bookiAmountField [value]="minor()" [onValueChange]="setMinor"
         currency="NOK" locale="nb-NO" aria-label="Invoice amount">
      <span bookiAmountFieldCurrency>NOK</span>
      <input bookiAmountFieldInput aria-label="Invoice amount">
    </div>
  `,
})
export class InvoiceAmount {
  readonly minor = signal<number | null>(12_500);
  readonly setMinor = (value: number | null) => this.minor.set(value);
}
```

Bind primitive options and callbacks as inputs. Callback inputs such as
`[onValueChange]` receive the shared primitive’s change details, including the
source and `cancel()` where the primitive supports it. Use the directive’s
`exportAs` name to read its `state()` signal in the template. Use a
`default…` input when the primitive should own its value. Supply country,
currency and locale on the relevant directives.

## Connect the agent

Create one bridge for the page with
`createBookiAgent` from `@booki-aui/angular/agent`. It exposes
`snapshot`, `act`, `query`, and `subscribe`. The package also exports
`registerTools` for WebMCP. Use the same
[`data-agent-confirm` and person-only rules](../../AGENTS.md#accounting-ux-rules)
as the other Booki adapters.

The library ships in Angular’s partial compilation format. In this repo,
`pnpm test:angular` installs the packed library in small Angular 21 and 22
apps, AOT-compiles and links them, then exercises the bridge in Chrome.
