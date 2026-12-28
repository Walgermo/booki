/** Only stable, public IDs and codes belong in this view. Drafts stay with the host. */
export type SaveStatus = {
  status: "pending" | "saved" | "refused" | "stale" | "partial";
  affected: string[];
  code?: string;
};
export type SaveRequest<T> = { before: T; next: T; ids: string[]; version: string; requestId: string; source?: string };
export type SaveResult<T> =
  | { status: "saved"; value: T; version: string }
  | { status: "partial"; value: T; version: string; failed: string[]; code: string }
  | { status: "stale" | "refused"; code: string };
export type SaveHandler<T> = (request: SaveRequest<T>) => Promise<SaveResult<T>>;
/** One instance per record. Host must check actor, request ID and version atomically on write. */
export function createBookiSave<T>(initial: T, version: string, write: SaveHandler<T>) {
  let current = initial;
  let generation = 0;
  let retry: SaveRequest<T> | undefined;
  let state: { value: T; version: string; save?: SaveStatus } = { value: initial, version };
  const listeners = new Set<() => void>();
  function publish(value: T, save?: SaveStatus) {
    state = { value, version, save };
    for (const notify of listeners) notify();
  }
  async function send(request: SaveRequest<T>) {
    const turn = ++generation;
    retry = undefined;
    publish(request.next, { status: "pending", affected: request.ids });
    let result: SaveResult<T>;
    try {
      result = await write(request);
    } catch {
      if (turn === generation) {
        retry = request;
        publish(request.next, { status: "refused", affected: request.ids, code: "save.unconfirmed" });
      }
      return;
    }
    if (turn !== generation) return;
    if (result.status === "saved" || result.status === "partial") {
      current = result.value;
      version = result.version;
      if (result.status === "saved") {
        publish(current, { status: "saved", affected: request.ids });
        return;
      }
      const failed = request.ids.filter((id) => result.failed.includes(id));
      if (failed.length) retry = { ...request, before: current, ids: failed, version, requestId: crypto.randomUUID() };
      publish(current, { status: "partial", affected: failed, code: result.code });
    } else {
      if (result.status === "refused") retry = { ...request, requestId: crypto.randomUUID() };
      publish(request.next, { status: result.status, affected: request.ids, code: result.code });
    }
  }
  return {
    read: () => state,
    subscribe(notify: () => void) {
      listeners.add(notify);
      return () => {
        listeners.delete(notify);
      };
    },
    reload(value: T, freshVersion: string) {
      generation++;
      retry = undefined;
      current = value;
      version = freshVersion;
      publish(current);
    },
    save(next: T, ids: string[], source?: string) {
      if (
        state.save?.status === "pending" ||
        state.save?.status === "stale" ||
        state.save?.status === "partial" ||
        state.save?.code === "save.unconfirmed" ||
        !ids.length
      )
        return false;
      return send({ before: current, next, ids: [...new Set(ids)], version, requestId: crypto.randomUUID(), source });
    },
    retry() {
      return retry ? send(retry) : false;
    },
  };
}
