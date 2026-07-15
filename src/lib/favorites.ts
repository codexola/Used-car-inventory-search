"use client";

import { useCallback, useEffect, useState } from "react";

const KEY = "carfront:favorites";
const EVENT = "carfront:favorites-changed";

function read(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function write(ids: string[]) {
  window.localStorage.setItem(KEY, JSON.stringify(ids));
  window.dispatchEvent(new CustomEvent(EVENT));
}

/** お気に入りID一覧を購読するフック */
export function useFavorites() {
  const [ids, setIds] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setIds(read());
    setReady(true);
    const handler = () => setIds(read());
    window.addEventListener(EVENT, handler);
    window.addEventListener("storage", handler);
    return () => {
      window.removeEventListener(EVENT, handler);
      window.removeEventListener("storage", handler);
    };
  }, []);

  const toggle = useCallback((id: string) => {
    const current = read();
    const next = current.includes(id)
      ? current.filter((x) => x !== id)
      : [...current, id];
    write(next);
  }, []);

  return { ids, count: ids.length, ready, toggle };
}

/** 単一車両のお気に入り状態 */
export function useFavorite(id: string) {
  const { ids, toggle, ready } = useFavorites();
  return { isFavorite: ids.includes(id), toggle: () => toggle(id), ready };
}
