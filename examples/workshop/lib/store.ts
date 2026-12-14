import { seedWorkshop, type Workshop } from "./workshop";

/**
 * One set of records for the whole server process, kept across hot reloads.
 * Your app reads and writes its database here instead.
 */
const holder = globalThis as typeof globalThis & { __workshopExample?: Workshop };

export function workshop(): Workshop {
  holder.__workshopExample ??= seedWorkshop();
  return holder.__workshopExample;
}
