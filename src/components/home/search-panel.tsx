"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Search } from "lucide-react";
import { MAKERS } from "@/data/filters";

export function SearchPanel() {
  const router = useRouter();
  const [maker, setMaker] = useState("");
  const [model, setModel] = useState("");

  const models = useMemo(() => {
    const m = MAKERS.find((x) => x.name === maker);
    return m?.models ?? [];
  }, [maker]);

  function onSearch() {
    const params = new URLSearchParams();
    if (maker) params.set("maker", maker);
    if (model) params.set("model", model);
    router.push(`/cars${params.toString() ? `?${params.toString()}` : ""}`);
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
      <div className="relative flex-1">
        <select
          value={maker}
          onChange={(e) => {
            setMaker(e.target.value);
            setModel("");
          }}
          className="h-12 w-full appearance-none rounded-lg border border-slate-300 bg-white px-4 pr-10 text-sm font-medium text-slate-700 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
        >
          <option value="">メーカー</option>
          {MAKERS.map((m) => (
            <option key={m.id} value={m.name}>
              {m.name}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      </div>

      <div className="relative flex-1">
        <select
          value={model}
          onChange={(e) => setModel(e.target.value)}
          disabled={!maker}
          className="h-12 w-full appearance-none rounded-lg border border-slate-300 bg-white px-4 pr-10 text-sm font-medium text-slate-700 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
        >
          <option value="">車種</option>
          {models.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      </div>

      <button
        type="button"
        onClick={onSearch}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-slate-900 px-8 text-sm font-bold text-white transition hover:bg-slate-800"
      >
        <Search className="h-4 w-4" />
        検索する
      </button>
    </div>
  );
}
