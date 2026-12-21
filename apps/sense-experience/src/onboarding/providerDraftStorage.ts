export function readProviderDraft<T extends object>(
  storage: Pick<Storage, "getItem">,
  key: string,
  fallback: T
): T {
  try {
    const raw = storage.getItem(key);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return fallback;
    return { ...fallback, ...parsed } as T;
  } catch {
    return fallback;
  }
}

export function writeProviderDraft(
  storage: Pick<Storage, "setItem">,
  key: string,
  draft: unknown
): boolean {
  try {
    storage.setItem(key, JSON.stringify(draft));
    return true;
  } catch {
    return false;
  }
}

export function clearProviderDraft(
  storage: Pick<Storage, "removeItem">,
  key: string
): boolean {
  try {
    storage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}
