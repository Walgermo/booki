import { createMessages } from "./message-render.js";

/** The "bridge." sentences, on their own: a module that needs only these loads only these. */
export const BRIDGE_EN = {
  // The agent bridge's own sentences (ui-sdk), written exactly as ui-sdk writes them, so `localize`
  // can read them back. Booki never throws these; `createBookiAgent({ language })` translates them.
  "bridge.no-component": 'No component "{ref}" on the page. Its labels: {labels}.',
  "bridge.no-component-none": 'No component "{ref}" on the page. Its labels: none.',
  "bridge.no-component-behind":
    'No component "{ref}" on the page. Its labels: {labels}. It may be behind one of these, which a step can open first: {closed}.',
  "bridge.needs-person-press": 'Needs a person: "{confirm}". Ask them to press "{button}" themselves.',
  "bridge.needs-person-change": 'Needs a person: "{confirm}". Ask them to make this change themselves.',
  "bridge.person-said-no": 'The person said no to "{confirm}".',
  "bridge.app-refused": "The app refused {action} on {ref}.",
  "bridge.cancelled": "{action} on {ref} was cancelled.",
  "bridge.no-answer": "No answer to {action} on {ref} in {seconds} seconds.",
  "bridge.no-button": 'No button "{text}" in {ref}. Buttons: {buttons}.',
  "bridge.button-disabled": '"{button}" in {ref} is disabled now.',
  "bridge.disabled": "{component} {ref} is disabled now.",
  "bridge.nothing-to-press": "{component} {ref} has nothing to press now.",
  "bridge.takes-no": "{component} {ref} takes no {action} now. It takes: {actions}.",
  "bridge.takes-no-nothing": "{component} {ref} takes no {action} now. It takes: nothing.",
  "bridge.press-takes-buttons": "press takes a button's text: {buttons}.",
  "bridge.press-opens": "press takes the text of a button inside it, and opens it first to find the button.",
  "bridge.no-item": 'No item "{item}" in {name}. Its items: {items}.',
  "bridge.needs-ref": "A step needs a ref: a component's ref from snapshot, or its label.",
  "bridge.needs-action": 'A step on "{ref}" needs an action, like "press".',
  "bridge.pressed": 'Pressed "{button}".',
  "bridge.pressed-after-opening": 'Pressed "{button}", after opening {ref}.',
  "bridge.pressed-closed": 'Pressed "{button}". {ref} is closed now.',
  "bridge.pressed-after-opening-closed": 'Pressed "{button}", after opening {ref}. {ref} is closed now.',
  "bridge.pressed-running": 'Pressed "{button}". Its action is still running.',
  "bridge.pressed-after-opening-running": 'Pressed "{button}", after opening {ref}. Its action is still running.',
  "bridge.still-running": "{action} is still running.",
  "bridge.didnt-take": "{action} on {name} ({ref}) didn't take: it is still {value}.",
  "bridge.didnt-take-step":
    "{action} on {name} ({ref}) didn't take: it is still {value}, and it moves in steps of {step}.",
  "bridge.took-other": "{action} on {name} ({ref}) took {value}, not {asked}. It is {value} now.",
  "bridge.took-other-step":
    "{action} on {name} ({ref}) took {value}, not {asked}: it moves in steps of {step}. It is {value} now.",
  "bridge.expect-failed": "{name} ({ref}) is {value}, not {expected}.",
  "bridge.number-range": "setValue on {name} ({ref}) takes a number from {min} to {max}, not {value}.",
  "bridge.number-min": "setValue on {name} ({ref}) takes a number of {min} or more, not {value}.",
  "bridge.number-max": "setValue on {name} ({ref}) takes a number of {max} or less, not {value}.",
  "bridge.act-shape": 'act takes { "steps": [{ "ref": "…", "action": "…", "args": […] }] }, not {given}. No step ran.',
  "bridge.act-extra": 'act takes "steps" and nothing else, not "{key}". No step ran.',
  "bridge.step-needs-ref": "{at} needs a ref: a component's ref from snapshot, or its label. No step ran.",
  "bridge.step-needs-action": '{at}, on "{ref}", needs an action, like "press". No step ran.',
  "bridge.step-needs-value": '{action} on "{ref}" needs its value, as "args": [value]. No step ran.',
  "bridge.steps-stay-done": "The steps before this one stay done.",
  "bridge.send-again-one": "Send it again with the step after it, {total} steps in one call.",
  "bridge.send-again-many": "Send it again with the {rest} steps after it, {total} steps in one call.",
} as const;

export const bridgeMessages = /* @__PURE__ */ createMessages(BRIDGE_EN);
