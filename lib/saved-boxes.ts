export interface SavedBoxEntry {
  slug: string;
  name: string;
  privateKey: string;
  unlockAt: string;
  savedAt: number;
}

const STORAGE_KEY = "stillpost:my-boxes:v1";
export const SAVED_BOXES_EVENT = "stillpost:boxes-updated";

export function getSavedBoxes(): SavedBoxEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is SavedBoxEntry =>
        Boolean(item && typeof item.privateKey === "string" && typeof item.slug === "string")
    );
  } catch {
    return [];
  }
}

export function saveBoxToBrowser(
  entry: Omit<SavedBoxEntry, "savedAt">
): void {
  if (typeof window === "undefined" || !entry.privateKey || !entry.slug) return;
  try {
    const existing = getSavedBoxes().filter(
      (b) => b.privateKey !== entry.privateKey && b.slug !== entry.slug
    );
    const next: SavedBoxEntry[] = [
      { ...entry, savedAt: Date.now() },
      ...existing,
    ].slice(0, 8);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(SAVED_BOXES_EVENT));
  } catch {
    // ignore storage quota errors
  }
}

export function removeSavedBox(privateKey: string): void {
  if (typeof window === "undefined") return;
  try {
    const next = getSavedBoxes().filter((b) => b.privateKey !== privateKey);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(SAVED_BOXES_EVENT));
  } catch {
    // ignore
  }
}
