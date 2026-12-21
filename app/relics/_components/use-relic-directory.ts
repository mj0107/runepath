import { useSearchParams } from "next/navigation";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import {
  buildRelicUrl,
  parseRelicParams,
  type RelicEntry,
  type RelicRarity,
  type RelicSort,
} from "../helpers";

const splitView = "(min-width: 1024px)";

function watchLayout(update: () => void) {
  const query = window.matchMedia(splitView);
  query.addEventListener("change", update);
  return () => query.removeEventListener("change", update);
}

function syncUrl(
  nextQuery: string,
  nextRarity: RelicRarity | "",
  nextSort: RelicSort,
  nextRelic: string,
) {
  const nextUrl =
    (window.location.pathname.startsWith("/en/") ? "/en" : "") +
    buildRelicUrl(
      {
        query: nextQuery,
        rarity: nextRarity,
        sort: nextSort,
        relic: nextRelic,
      },
      window.location.search,
    );
  if (nextUrl !== window.location.pathname + window.location.search) {
    window.history.replaceState(null, "", nextUrl);
  }
}

export function useRelicDirectory(items: readonly RelicEntry[]) {
  const searchParams = useSearchParams();
  const validIds = useMemo(
    () => new Set(items.map((item) => item.id)),
    [items],
  );
  const parsed = parseRelicParams(searchParams, validIds);
  const [draftQuery, setDraftQuery] = useState<string | null>(null);
  const hasSidebar = useSyncExternalStore(
    watchLayout,
    () => window.matchMedia(splitView).matches,
    () => false,
  );
  const query = draftQuery ?? parsed.query;
  const rarity = parsed.rarity;
  const sort = parsed.sort;
  const selectedId = parsed.relic;

  useEffect(() => {
    function handlePopState() {
      setDraftQuery(null);
    }
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const modalRelic =
    !hasSidebar && selectedId
      ? items.find((item) => item.id === selectedId)
      : undefined;

  useLayoutEffect(() => {
    return () => {
      setDraftQuery(null);
    };
  }, []);

  function handleUpdateFilters(
    nextQuery: string,
    nextRarity: RelicRarity | "",
    nextSort: RelicSort,
  ) {
    if (nextQuery !== query) {
      setDraftQuery(nextQuery);
    }
    syncUrl(
      nextQuery,
      nextRarity,
      nextSort,
      nextRarity !== rarity || nextQuery !== query ? "" : selectedId,
    );
  }

  function handleSearchBlur() {
    if (draftQuery !== null && draftQuery.trim() === parsed.query) {
      setDraftQuery(null);
    }
  }

  const handleSelectRelic = useCallback(
    (id: string) => syncUrl(query, rarity, sort, id),
    [query, rarity, sort],
  );

  const handleReset = useCallback(() => {
    setDraftQuery(null);
    syncUrl("", "", "popular", "");
  }, []);

  function handleDialogClose() {
    if (!window.matchMedia(splitView).matches) {
      syncUrl(query, rarity, sort, "");
    }
  }

  return {
    modalRelic,
    handleDialogClose,
    viewProps: {
      hasSidebar,
      query,
      rarity,
      sort,
      selectedId,
      scrollTargetId: selectedId,
      onUpdateFilters: handleUpdateFilters,
      onSearchBlur: handleSearchBlur,
      onSelectRelic: handleSelectRelic,
      onReset: handleReset,
    },
  };
}
