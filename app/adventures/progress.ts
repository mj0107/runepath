"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import { rewardClaimKey } from "@/content/adventures";

export const ADVENTURE_PROGRESS_STORAGE_KEY = "runepath:adventure-rewards:v1";
export const makeClaimKey = rewardClaimKey;
const CHANGE_EVENT = "runepath:adventure-progress-change";

export interface StoredAdventureProgress {
  version: 1;
  claimed: string[];
}

export interface ProgressSnapshot {
  claimed: readonly string[];
  storageError: boolean;
}

const UNINITIALIZED = Symbol("uninitialized");
const EMPTY_CLAIMED: readonly string[] = Object.freeze([]);
const EMPTY_SET: ReadonlySet<string> = new Set();
const EMPTY_SNAPSHOT: ProgressSnapshot = Object.freeze({
  claimed: EMPTY_CLAIMED,
  storageError: false,
});

let cachedRaw: string | null | typeof UNINITIALIZED = UNINITIALIZED;
let cachedSnapshot: ProgressSnapshot = EMPTY_SNAPSHOT;
let memoryOnly = false;

export function normalizeClaimed(keys: Iterable<string>): string[] {
  const unique = new Set<string>();
  for (const key of keys) {
    if (typeof key !== "string") continue;
    const trimmed = key.trim();
    const parts = trimmed.split(":");
    if (parts.length === 2 && parts[0].trim() && parts[1].trim()) {
      unique.add(`${parts[0].trim()}:${parts[1].trim()}`);
    }
  }
  return Array.from(unique).sort();
}

export function parseProgress(raw: string | null): string[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed === "object" &&
      "version" in parsed &&
      (parsed as { version: unknown }).version === 1 &&
      "claimed" in parsed &&
      Array.isArray((parsed as { claimed: unknown }).claimed)
    ) {
      return normalizeClaimed((parsed as { claimed: unknown[] }).claimed as string[]);
    }
  } catch {
    return [];
  }
  return [];
}

function readSnapshot(): ProgressSnapshot {
  if (typeof window === "undefined") return EMPTY_SNAPSHOT;
  if (memoryOnly) return cachedSnapshot;

  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(ADVENTURE_PROGRESS_STORAGE_KEY);
  } catch {
    memoryOnly = true;
    cachedSnapshot = {
      claimed: cachedSnapshot.claimed,
      storageError: true,
    };
    return cachedSnapshot;
  }

  if (raw === cachedRaw) return cachedSnapshot;
  cachedRaw = raw;
  const parsed = parseProgress(raw);
  cachedSnapshot = {
    claimed: parsed.length ? parsed : EMPTY_CLAIMED,
    storageError: false,
  };
  return cachedSnapshot;
}

function getServerSnapshot(): ProgressSnapshot {
  return EMPTY_SNAPSHOT;
}

function writeClaimed(next: Iterable<string>) {
  if (typeof window === "undefined") return;
  const sorted = normalizeClaimed(next);
  const nextClaimed = sorted.length ? sorted : EMPTY_CLAIMED;
  const payload: StoredAdventureProgress = {
    version: 1,
    claimed: sorted,
  };
  const raw = JSON.stringify(payload);

  if (!memoryOnly) {
    try {
      window.localStorage.setItem(ADVENTURE_PROGRESS_STORAGE_KEY, raw);
      cachedRaw = raw;
      cachedSnapshot = {
        claimed: nextClaimed,
        storageError: false,
      };
    } catch {
      memoryOnly = true;
      cachedSnapshot = {
        claimed: nextClaimed,
        storageError: true,
      };
    }
  } else {
    cachedSnapshot = {
      claimed: nextClaimed,
      storageError: true,
    };
  }

  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onStoreChange: () => void) {
  if (typeof window === "undefined") return () => {};
  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === ADVENTURE_PROGRESS_STORAGE_KEY) {
      onStoreChange();
    }
  };
  window.addEventListener("storage", handleStorage);
  window.addEventListener(CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(CHANGE_EVENT, onStoreChange);
  };
}

export function toggleClaimKey(adventureId: string, stepId: string) {
  const key = makeClaimKey(adventureId, stepId);
  const next = new Set(readSnapshot().claimed);
  if (next.has(key)) next.delete(key);
  else next.add(key);
  writeClaimed(next);
}

export function setAdventureStepClaims(
  adventureId: string,
  stepIds: readonly string[],
  claimed: boolean,
) {
  const next = new Set(readSnapshot().claimed);
  for (const stepId of stepIds) {
    const key = makeClaimKey(adventureId, stepId);
    if (claimed) next.add(key);
    else next.delete(key);
  }
  writeClaimed(next);
}

export function clearAdventureClaims(adventureId: string) {
  const prefix = `${adventureId}:`;
  const next = new Set<string>();
  for (const key of readSnapshot().claimed) {
    if (!key.startsWith(prefix)) next.add(key);
  }
  writeClaimed(next);
}

export function useAdventureProgress() {
  const snapshot = useSyncExternalStore(
    subscribe,
    readSnapshot,
    getServerSnapshot,
  );
  const claimed = useMemo(
    () => (snapshot.claimed.length ? new Set(snapshot.claimed) : EMPTY_SET),
    [snapshot.claimed],
  );

  const isClaimed = useCallback(
    (adventureId: string, stepId: string) =>
      claimed.has(makeClaimKey(adventureId, stepId)),
    [claimed],
  );

  const toggleStep = useCallback((adventureId: string, stepId: string) => {
    toggleClaimKey(adventureId, stepId);
  }, []);

  const setAllSteps = useCallback(
    (adventureId: string, stepIds: readonly string[], value = true) => {
      setAdventureStepClaims(adventureId, stepIds, value);
    },
    [],
  );

  const clearAdventure = useCallback((adventureId: string) => {
    clearAdventureClaims(adventureId);
  }, []);

  return {
    claimed,
    claimedCount: snapshot.claimed.length,
    storageError: snapshot.storageError,
    isClaimed,
    toggleStep,
    setAllSteps,
    clearAdventure,
  };
}
