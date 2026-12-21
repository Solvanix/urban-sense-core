export const accessPreferenceIds = ["step_free", "sensory", "easy_read", "support", "transport"] as const;

export type AccessPreferenceId = (typeof accessPreferenceIds)[number];

const allowedPreferenceIds = new Set<string>(accessPreferenceIds);

export function normalizeAccessPreferenceSelection(value: unknown): AccessPreferenceId[] {
  if (!Array.isArray(value)) return [];

  const seen = new Set<string>();
  return value.filter((item): item is AccessPreferenceId => {
    if (typeof item !== "string" || !allowedPreferenceIds.has(item) || seen.has(item)) return false;
    seen.add(item);
    return true;
  });
}

export function parseAccessPreferenceSelection(raw: string | null): AccessPreferenceId[] {
  if (!raw) return [];
  try {
    return normalizeAccessPreferenceSelection(JSON.parse(raw) as unknown);
  } catch {
    return [];
  }
}

export function readAccessPreferenceSelection(
  storage: Pick<Storage, "getItem">,
  key: string
): AccessPreferenceId[] {
  try {
    return parseAccessPreferenceSelection(storage.getItem(key));
  } catch {
    return [];
  }
}

export function saveAccessPreferenceSelection(
  storage: Pick<Storage, "setItem">,
  key: string,
  value: unknown
): boolean {
  try {
    storage.setItem(key, JSON.stringify(normalizeAccessPreferenceSelection(value)));
    return true;
  } catch {
    return false;
  }
}

export function clearAccessPreferenceSelection(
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
