import { accountingPolicy } from "@booki-aui/core/accounting";
import { basePolicy, combinePolicies, definePolicy, STANDARD_ROLES, type Policy } from "@booki-aui/core/base";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const booking = combinePolicies(
  basePolicy,
  definePolicy({
    domain: "booking",
    permissions: {
      "slot.hold": {},
      "booking.confirm": { personOnly: true, confirm: "Confirming a booking needs a person" },
      "booking.refund": { personOnly: true, confirm: "Refunding a booking needs a person" },
    },
    duties: [{ first: "booking.confirm", second: "booking.refund", reason: "Whoever confirmed cannot refund." }],
    roles: [
      { id: "reception", name: "Reception", permissions: ["slot.hold", "booking.confirm"] },
      { id: "manager", name: "Manager", permissions: ["booking.confirm", "booking.refund"] },
    ],
  }),
);
const deeds = [{ actorId: "ola", permission: "booking.confirm" }];

// The warning is given once for a page, so each test takes a page of its own.
let react: typeof import("./base.js");
let warn: ReturnType<typeof vi.spyOn>;
beforeEach(async () => {
  vi.resetModules();
  react = await import("./base.js");
  warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
});
afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

type Props = Omit<Parameters<typeof react.BookiAccessProvider>[0], "children">;

function Why({ permission }: { permission: string }) {
  return <p>{react.useBookiAccess()?.why(permission, deeds) ?? "may"}</p>;
}
function show(props: Props, country: "US" | "NO" = "US", children: ReactNode = <Why permission="booking.refund" />) {
  return render(
    <react.BookiLocaleProvider defaultCountry={country}>
      <react.BookiAccessProvider {...props}>{children}</react.BookiAccessProvider>
    </react.BookiLocaleProvider>,
  );
}
const text = () => document.querySelector("p")!.textContent;

describe("BookiAccessProvider with a policy", () => {
  it("takes the roles and the duty rules from it", () => {
    show({ actor: { id: "kari", roles: ["reception"] }, policy: booking });
    expect(text()).toBe('"kari" may not do "booking.refund". It takes one of these roles: Manager.');
    cleanup();
    show({ actor: { id: "kari", roles: ["manager"] }, policy: booking });
    expect(text()).toBe("may");
    cleanup();
    show({ actor: { id: "ola", roles: ["manager"] }, policy: booking });
    expect(text()).toBe("Whoever confirmed cannot refund.");
  });

  it("lets roles and dutyRules replace the policy's, one by one", () => {
    const roles = [{ id: "owner", name: "Owner", permissions: ["booking.refund"] }];
    show({ actor: { id: "ola", roles: ["owner"] }, policy: booking, roles });
    expect(text()).toBe("Whoever confirmed cannot refund.");
    cleanup();
    show({ actor: { id: "ola", roles: ["manager"] }, policy: booking, dutyRules: [] });
    expect(text()).toBe("may");
  });
});

describe("the warning about standard roles", () => {
  const actor = { id: "kari", roles: ["manager"] };

  it("comes once when the app has a policy of its own, whichever is made first", () => {
    react.createBookiAgent({ policy: booking });
    show({ actor });
    show({ actor });
    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn.mock.calls[0]![0]).toContain("<BookiAccessProvider policy={policy}>");
  });

  it("comes when the bridge is made after the provider", () => {
    show({ actor });
    expect(warn).not.toHaveBeenCalled();
    react.createBookiAgent({ policy: booking });
    expect(warn).toHaveBeenCalledTimes(1);
  });

  it("comes when the policy is only used to mark a button", () => {
    show({ actor });
    react.personOnlyFor(booking, "booking.refund");
    expect(warn).toHaveBeenCalledTimes(1);
  });

  it("comes for roles of the app's own on Booki's permissions", () => {
    show({ actor });
    const own: Policy = {
      ...combinePolicies(basePolicy),
      roles: [{ id: "clerk", name: "Clerk", permissions: ["approval.decide"] }],
    };
    react.createBookiAgent({ policy: own });
    expect(warn).toHaveBeenCalledTimes(1);
  });

  it("stays away when the provider has the policy or roles, or the policy is Booki's", () => {
    react.createBookiAgent({ policy: booking });
    show({ actor, policy: booking });
    show({ actor, roles: booking.roles });
    show({ actor, roles: STANDARD_ROLES });
    expect(warn).not.toHaveBeenCalled();
  });

  it("stays away for a policy Booki ships, and for an app with none", () => {
    show({ actor });
    react.createBookiAgent();
    react.createBookiAgent({ policy: combinePolicies(basePolicy, accountingPolicy) });
    expect(warn).not.toHaveBeenCalled();
  });

  it("stays away in production", () => {
    vi.stubEnv("NODE_ENV", "production");
    react.createBookiAgent({ policy: booking });
    show({ actor });
    expect(warn).not.toHaveBeenCalled();
  });
});

describe("useBookiAccess().why()", () => {
  const denied = { actor: { id: "kari", roles: ["reception"] }, policy: booking };

  it("answers in Norwegian under the NO profile, and leaves the policy's own words alone", async () => {
    show(denied, "NO");
    await waitFor(() =>
      expect(text()).toBe('"kari" har ikke lov til "booking.refund". Det krever en av disse rollene: Manager.'),
    );
    cleanup();
    show({ actor: { id: "ola", roles: ["manager"] }, policy: booking }, "NO");
    expect(text()).toBe("Whoever confirmed cannot refund.");
  });

  it("follows a change of country", async () => {
    const ui = (country: "US" | "NO") => (
      <react.BookiLocaleProvider country={country}>
        <react.BookiAccessProvider {...denied}>
          <Why permission="booking.refund" />
        </react.BookiAccessProvider>
      </react.BookiLocaleProvider>
    );
    const view = render(ui("US"));
    expect(text()).toMatch(/may not do/);
    view.rerender(ui("NO"));
    await waitFor(() => expect(text()).toMatch(/har ikke lov til/));
    view.rerender(ui("US"));
    expect(text()).toMatch(/may not do/);
  });

  it("keeps a refusal in a control's state in English, for the agent", async () => {
    const { useAccessFor } = await import("./access.js");
    function Denied() {
      const { denied: reasons } = useAccessFor({ refund: "booking.refund" });
      return <output>{reasons?.refund}</output>;
    }
    show(
      denied,
      "NO",
      <>
        <Why permission="booking.refund" />
        <Denied />
      </>,
    );
    await waitFor(() => expect(text()).toMatch(/har ikke lov til/));
    expect(screen.getByRole("status").textContent).toMatch(/may not do/);
  });
});
