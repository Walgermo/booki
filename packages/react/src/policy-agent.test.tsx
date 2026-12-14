import { definePolicy } from "@booki-aui/core/policy";
import { Button } from "@ui-sdk/react/button";
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { createBookiAgent } from "./booki-agent.js";

afterEach(() => cleanup());

type Result = { ok: boolean; error?: { step: number; message: string } };

describe("an agent given the app's policy", () => {
  it("refuses a step marked with one of its confirm sentences, whatever allow says", async () => {
    const booking = definePolicy({
      domain: "booking",
      permissions: {
        "booking.confirm": { personOnly: true, confirm: "Confirming a booking with the customer needs a person" },
      },
    });
    let asked = 0;
    const allow = () => {
      asked += 1;
      return true;
    };
    render(<Button data-agent-confirm="Confirming a booking with the customer needs a person">Confirm</Button>);

    // Before the policy is known, the sentence is an ordinary confirm: `allow` decides.
    const before = (await createBookiAgent({ allow }).act({ steps: [{ ref: "Confirm", action: "press" }] })) as Result;
    expect(before.ok).toBe(true);
    expect(asked).toBe(1);

    const agent = createBookiAgent({ allow, policy: booking });
    const result = (await agent.act({ steps: [{ ref: "Confirm", action: "press" }] })) as Result;
    expect(result.ok).toBe(false);
    expect(result.error?.message).toMatch(/Confirming a booking with the customer needs a person/);
    expect(asked).toBe(1);
  });
});
