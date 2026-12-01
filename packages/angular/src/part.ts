import { booleanAttribute, type Signal } from "@angular/core";
import type { Primitive, SlotName, StateOf } from "@ui-sdk/core";

export function optionalBoolean(value: unknown): boolean | undefined {
  return value === undefined ? undefined : booleanAttribute(value);
}

export type BookiPart<P extends Primitive, S extends SlotName<P>> = {
  element: Signal<HTMLElement | null>;
  present: Signal<boolean>;
  state: Signal<StateOf<P, S>>;
};
