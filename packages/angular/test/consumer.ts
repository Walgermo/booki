import { Component, signal } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { AmountField, AmountFieldInput } from "@booki-aui/angular/amount-field";
import { VoucherComposer, VoucherComposerDebit } from "@booki-aui/angular/voucher-composer";
import { createBookiAgent } from "@booki-aui/angular/agent";
import { personOnly } from "@booki-aui/primitives/person-only";

@Component({
  selector: "booki-test",
  imports: [AmountField, AmountFieldInput, VoucherComposer, VoucherComposerDebit],
  template: `
    <div bookiAmountField [value]="minor()" [onValueChange]="setMinor"
         currency="USD" locale="en-US" aria-label="Invoice amount">
      <input bookiAmountFieldInput aria-label="Invoice amount">
    </div>
    <div bookiAmountField [defaultValue]="0" aria-label="Approval amount" data-agent-confirm="Change approval amount">
      <input bookiAmountFieldInput aria-label="Approval amount">
    </div>
    <div bookiAmountField [defaultValue]="0" aria-label="Locked amount" [attr.data-agent-confirm]="personDecision">
      <input bookiAmountFieldInput aria-label="Locked amount">
    </div>
    <div bookiAmountField [defaultValue]="0" aria-label="Private amount" secret>
      <input bookiAmountFieldInput aria-label="Private amount">
    </div>
    <div bookiVoucherComposer [defaultLines]="lines" currency="USD" locale="en-US" aria-label="Test voucher">
      <input bookiVoucherComposerDebit [value]="'line-a'" aria-label="Debit">
    </div>
    <output>{{ minor() }}</output>
  `,
})
class Consumer {
  readonly minor = signal<number | null>(12_500);
  readonly setMinor = (value: number | null) => this.minor.set(value);
  readonly personDecision = personOnly("Changing the locked amount needs a person");
  readonly lines = [{ id: "line-a", account: "1500", accountName: "AR", debitMinor: 100, creditMinor: 0 }];
}

let allowed = false;
const audit: string[] = [];
const asks: string[] = [];
const agent = createBookiAgent({
  agentId: "angular-smoke",
  allow: (step) => {
    if (!step.confirm) return true;
    asks.push(step.confirm);
    return allowed;
  },
  audit: (row) => audit.push(row.action),
});

bootstrapApplication(Consumer).then(() => {
  const changes: Array<{ source: string; key: string }> = [];
  agent.subscribe(({ source, key }) => changes.push({ source, key }));
  Object.assign(window, {
    agent,
    audit,
    asks,
    changes,
    approve: () => {
      allowed = true;
    },
  });
});
