import { BookiMessageError } from "./message-render.js";

export { BookiMessageError };

/**
 * `isBookiError(value) && value.code === code`, without loading the catalogue:
 * a Booki error with this code, also one from another copy of core.
 */
export function hasMessageCode(value: unknown, code: string): value is BookiMessageError {
  if (value instanceof BookiMessageError) return value.code === code;
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as { code?: unknown; params?: unknown };
  return candidate.code === code && typeof candidate.params === "object" && candidate.params !== null;
}
