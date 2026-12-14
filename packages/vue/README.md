# @booki-aui/vue

Experimental. This adapter is less tested than `@booki-aui/react`, and its API may
change between releases. See the
[Support section](https://github.com/Walgermo/booki#support) of the README.

Agent-first UI components for Vue. The same rules, state and agent
actions as `@booki-aui/react`, generated from the same framework-free definitions
in `@booki-aui/primitives`.

```bash
booki_version=$(npm view @booki-aui/vue@latest version) &&
ui_sdk_version=$(npm view "@booki-aui/vue@$booki_version" peerDependencies.@ui-sdk/core) &&
pnpm add --save-exact "@booki-aui/vue@$booki_version" "@booki-aui/styles@$booki_version" \
  "@ui-sdk/core@$ui_sdk_version" "@ui-sdk/vue@$ui_sdk_version"
```

Each control is a namespace of parts, like `AmountField.Root` and
`AmountField.Input`. Create the agent bridge once with `createBookiAgent`.

Import `@booki-aui/vue/base` for the controls every industry can use and the
agent bridge, and `/accounting`, `/auditing` or `/sales` for a domain's. The
root has all of them, and each control has an entry of its own. See
[Booki outside accounting](https://github.com/Walgermo/booki/blob/main/docs/other-industries.md).

Peer dependencies: `@ui-sdk/core` and `@ui-sdk/vue` 0.1.0-beta.23.
