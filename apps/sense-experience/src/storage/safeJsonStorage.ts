export type JsonArrayReadResult<T> = {
  value: T[];
  status: "ok" | "missing" | "invalid" | "unavailable";
};

export function readJsonArrayResult<T>(
  storage: Pick<Storage, "getItem">,
  key: string
): JsonArrayReadResult<T> {
  let raw: string | null;
  try {
    raw = storage.getItem(key);
  } catch {
    return { value: [], status: "unavailable" };
  }
  if (raw === null) return { value: [], status: "missing" };
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed)
      ? { value: parsed as T[], status: "ok" }
      : { value: [], status: "invalid" };
  } catch {
    return { value: [], status: "invalid" };
  }
}

export function readJsonArray<T>(
  storage: Pick<Storage, "getItem">,
  key: string
): T[] {
  return readJsonArrayResult<T>(storage, key).value;
}

export function writeJson(
  storage: Pick<Storage, "setItem">,
  key: string,
  value: unknown
): boolean {
  try {
    const serialized = JSON.stringify(value);
    if (serialized === undefined) return false;
    storage.setItem(key, serialized);
    return true;
  } catch {
    return false;
  }
}
