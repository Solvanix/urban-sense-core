export function readJsonArray<T>(
  storage: Pick<Storage, "getItem">,
  key: string
): T[] {
  try {
    const parsed: unknown = JSON.parse(storage.getItem(key) ?? "[]");
    return Array.isArray(parsed) ? parsed as T[] : [];
  } catch {
    return [];
  }
}

export function writeJson(
  storage: Pick<Storage, "setItem">,
  key: string,
  value: unknown
): boolean {
  try {
    storage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
