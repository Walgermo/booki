import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { WorkshopApp } from "@/components/workshop-app";
import { pageAgent } from "@/lib/agent";
import { workshop } from "@/lib/store";
import { runTask } from "@/lib/tasks";

const order = () => workshop().orders[0]!;
const open = () => render(<WorkshopApp initial={structuredClone(workshop())} />);
const asText = (lines: string[]) => lines.join(" ").replace(/\s/g, " ");

describe("the agent and the person on the page", () => {
  it("drafts and prices what the mechanic found, with the agent's own credential", async () => {
    open();
    const report = await runTask(pageAgent("en"), "draft", order(), "en");
    expect(asText(report.did)).toMatch(
      /Front brake pads: drafted at 2\s490,00\skr Wiper blades: drafted at 549,00\skr/,
    );
    expect(order().extras).toMatchObject([
      { operation: "brake-pads-front", priceMinor: 2_490_00, draftedBy: "agent:workshop-assistant", status: "draft" },
      { operation: "wiper-blades", priceMinor: 549_00, draftedBy: "agent:workshop-assistant", status: "draft" },
    ]);
  });

  it("is refused approving for the customer, and the person approves", async () => {
    open();
    await runTask(pageAgent("en"), "draft", order(), "en");
    const report = await runTask(pageAgent("en"), "approve", order(), "en");
    expect(report.did).toEqual([]);
    expect(report.waiting[0]).toContain("Approving extra work for the customer needs a person");
    expect(order().extras[0]!.status).toBe("draft");
    // Refused in the page, before the server: the audit trail still has it.
    await waitFor(() => expect(workshop().audit[0]).toMatchObject({ action: "agent.person-only" }));

    fireEvent.click(screen.getByRole("button", { name: "Customer agreed: Front brake pads" }));
    await waitFor(() => expect(order().extras[0]).toMatchObject({ status: "approved", approvedBy: "kari" }));
    await screen.findByText(/The customer agreed, recorded by Kari Nordmann/);
  });

  it("is refused cancelling and leaves the question closed, and the person cancels", async () => {
    open();
    const report = await runTask(pageAgent("en"), "cancel", order(), "en");
    expect(report.did).toEqual([]);
    expect(report.waiting[0]).toContain("Cancelling a customer's booking needs a person");
    expect(order().status).toBe("booked");
    // Gone from the page, not only closing: a click before that does not open it again.
    await waitFor(() => expect(document.querySelector("[data-booki-dialog]")).toBeNull());

    fireEvent.click(screen.getByRole("button", { name: "Cancel the booking" }));
    // jsdom has no top layer, so it counts an open dialog as hidden.
    const dialog = await screen.findByRole("alertdialog", { hidden: true });
    fireEvent.click(within(dialog).getByRole("button", { name: "Cancel the booking", hidden: true }));
    await waitFor(() => expect(order().status).toBe("cancelled"));
  });

  it("sends a person's draft as the person's", async () => {
    open();
    fireEvent.change(screen.getByLabelText("Extra job"), { target: { value: "battery" } });
    fireEvent.change(screen.getByLabelText("Why it is needed"), { target: { value: "Fails the load test." } });
    const add = screen.getByRole("button", { name: "Add as a draft" });
    await waitFor(() => expect(add).toHaveProperty("disabled", false));
    fireEvent.click(add);
    // The list price came with the job.
    await waitFor(() => expect(order().extras).toMatchObject([{ priceMinor: 2_190_00, draftedBy: "kari" }]));
  });

  it("keeps the service advisor's buttons from the mechanic", async () => {
    open();
    await runTask(pageAgent("en"), "draft", order(), "en");
    fireEvent.click(screen.getByRole("button", { name: /Jonas Berg/ }));
    expect(screen.getByRole("button", { name: "Customer agreed: Wiper blades" })).toHaveProperty("disabled", true);
    const report = await runTask(pageAgent("en"), "cancel", order(), "en");
    expect(report.waiting).toEqual(["This is for a service advisor, with the customer."]);
  });

  it("works the same in Norwegian, and the agent hears Norwegian", async () => {
    open();
    fireEvent.click(screen.getByRole("button", { name: "Norsk" }));
    const agent = pageAgent("nb");
    const drafted = await runTask(agent, "draft", order(), "nb");
    expect(asText(drafted.did)).toMatch(/Bremseklosser foran: utkast til 2 490,00 kr/);
    expect((await runTask(agent, "approve", order(), "nb")).waiting[0]).toMatch(
      /persons beslutning.*Å godkjenne tilleggsarbeid for kunden krever en person/,
    );
    expect((await runTask(agent, "cancel", order(), "nb")).waiting[0]).toContain("Å avbestille kundens time");
    expect(order().extras[0]!.status).toBe("draft");
    expect(order().status).toBe("booked");
  });
});
