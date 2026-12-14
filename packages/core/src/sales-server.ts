/** The server guard for sales: closing a deal, a person's decision. */
import { closeDeal, type Deal, type DealOutcome, type PipelineStage } from "./pipeline.js";
import { guard, type GuardContext, type Verdict } from "./server-base.js";

/** Mark a deal won or lost: a person's, recorded under their id. Lost needs a reason. */
export function guardCloseDeal(
  context: GuardContext,
  input: { deal: Deal; stages: PipelineStage[]; outcome: DealOutcome; at: string; reason?: string },
): Verdict<Deal> {
  return guard(context, "deal.close", () =>
    closeDeal(input.deal, input.stages, input.outcome, context.actor!.id, input.at, input.reason),
  );
}
