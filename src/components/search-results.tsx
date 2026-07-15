"use client";

import { useCallback, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  SlidersHorizontal,
  X,
  Search as SearchIcon,
  ChevronDown,
} from "lucide-react";
import { CARS } from "@/data/cars";
import {
  MAKERS,
  BODY_TYPES,
  PRICE_RANGES,
  USE_CASES,
  MISSIONS,
  FUELS,
  DRIVES,
  COLORS,
  SORT_OPTIONS,
  type SortId,
} from "@/data/filters";
import {
  applyFilters,
  countActiveFilters,
  parseFilters,
  sortCars,
} from "@/lib/search";
import { cn, formatMileage } from "@/lib/utils";
import { CarCard } from "@/components/car-card";

const PAGE_SIZE = 12;

const YEAR_OPTIONS = Array.from({ length: 17 }, (_, i) => 2026 - i);
const MILEAGE_OPTIONS = [
  { v: 10000, l: "1万km以下" },
  { v: 30000, l: "3万km以下" },
  { v: 50000, l: "5万km以下" },
  { v: 70000, l: "7万km以下" },
  { v: 100000, l: "10万km以下" },
  { v: 150000, l: "15万km以下" },
];

export function SearchResults() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const filters = useMemo(() => parseFilters(searchParams), [searchParams]);
  const sort = (searchParams.get("sort") as SortId) || "recommended";
  const page = Math.max(1, Number(searchParams.get("page") || "1"));

  const results = useMemo(() => {
    const filtered = applyFilters(CARS, filters);
    return sortCars(filtered, sort);
  }, [filters, sort]);

  const total = results.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paged = results.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const activeCount = countActiveFilters(filters);

  const pushParams = useCallback(
    (mutate: (p: URLSearchParams) => void, resetPage = true) => {
      const p = new URLSearchParams(searchParams.toString());
      mutate(p);
      if (resetPage) p.delete("page");
      const qs = p.toString();
      router.push(`${pathname}${qs ? `?${qs}` : ""}`, { scroll: false });
    },
    [router, pathname, searchParams],
  );

  const toggleMulti = useCallback(
    (key: string, value: string) => {
      pushParams((p) => {
        const current = (p.get(key) ?? "").split(",").filter(Boolean);
        const next = current.includes(value)
          ? current.filter((v) => v !== value)
          : [...current, value];
        if (next.length) p.set(key, next.join(","));
        else p.delete(key);
      });
    },
    [pushParams],
  );

  const setSingle = useCallback(
    (key: string, value: string) => {
      pushParams((p) => {
        if (value) p.set(key, value);
        else p.delete(key);
      });
    },
    [pushParams],
  );

  const isChecked = (key: string, value: string) =>
    (searchParams.get(key) ?? "").split(",").filter(Boolean).includes(value);

  const goToPage = (n: number) => {
    pushParams((p) => p.set("page", String(n)), false);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const clearAll = () => router.push(pathname, { scroll: false });

  const activeChips = buildChips(filters);

  const filterPanel = (
    <div className="space-y-5">
      <FilterSection title="キーワード" defaultOpen>
        <div className="relative">
          <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            defaultValue={filters.q}
            placeholder="車名・特徴で検索"
            onKeyDown={(e) => {
              if (e.key === "Enter") setSingle("q", (e.target as HTMLInputElement).value);
            }}
            onBlur={(e) => {
              if (e.target.value !== filters.q) setSingle("q", e.target.value);
            }}
            className="h-10 w-full rounded-lg border border-slate-300 pl-9 pr-3 text-sm focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
          />
        </div>
      </FilterSection>

      <FilterSection title="メーカー" defaultOpen>
        <CheckList
          items={MAKERS.map((m) => ({ value: m.name, label: m.name }))}
          isChecked={(v) => isChecked("maker", v)}
          onToggle={(v) => toggleMulti("maker", v)}
        />
      </FilterSection>

      <FilterSection title="ボディタイプ" defaultOpen>
        <CheckList
          items={BODY_TYPES.map((b) => ({ value: b.id, label: b.label }))}
          isChecked={(v) => isChecked("bodyType", v)}
          onToggle={(v) => toggleMulti("bodyType", v)}
        />
      </FilterSection>

      <FilterSection title="価格帯">
        <CheckList
          items={PRICE_RANGES.map((p) => ({ value: p.id, label: p.label }))}
          isChecked={(v) => isChecked("price", v)}
          onToggle={(v) => toggleMulti("price", v)}
        />
      </FilterSection>

      <FilterSection title="用途・ライフスタイル">
        <CheckList
          items={USE_CASES.map((u) => ({ value: u.id, label: u.label }))}
          isChecked={(v) => isChecked("useCase", v)}
          onToggle={(v) => toggleMulti("useCase", v)}
        />
      </FilterSection>

      <FilterSection title="年式・走行距離">
        <div className="grid grid-cols-2 gap-2">
          <SelectBox
            value={filters.yearMin?.toString() ?? ""}
            onChange={(v) => setSingle("yearMin", v)}
            placeholder="年式(下限)"
            options={YEAR_OPTIONS.map((y) => ({ value: String(y), label: `${y}年〜` }))}
          />
          <SelectBox
            value={filters.yearMax?.toString() ?? ""}
            onChange={(v) => setSingle("yearMax", v)}
            placeholder="年式(上限)"
            options={YEAR_OPTIONS.map((y) => ({ value: String(y), label: `〜${y}年` }))}
          />
        </div>
        <div className="mt-2">
          <SelectBox
            value={filters.mileageMax?.toString() ?? ""}
            onChange={(v) => setSingle("mileageMax", v)}
            placeholder="走行距離"
            options={MILEAGE_OPTIONS.map((m) => ({ value: String(m.v), label: m.l }))}
          />
        </div>
      </FilterSection>

      <FilterSection title="ミッション">
        <CheckList
          items={MISSIONS.map((m) => ({ value: m, label: m }))}
          isChecked={(v) => isChecked("mission", v)}
          onToggle={(v) => toggleMulti("mission", v)}
          columns={3}
        />
      </FilterSection>

      <FilterSection title="燃料">
        <CheckList
          items={FUELS.map((f) => ({ value: f, label: f }))}
          isChecked={(v) => isChecked("fuel", v)}
          onToggle={(v) => toggleMulti("fuel", v)}
          columns={2}
        />
      </FilterSection>

      <FilterSection title="駆動方式">
        <CheckList
          items={DRIVES.map((d) => ({ value: d, label: d }))}
          isChecked={(v) => isChecked("drive", v)}
          onToggle={(v) => toggleMulti("drive", v)}
          columns={3}
        />
      </FilterSection>

      <FilterSection title="色">
        <CheckList
          items={COLORS.map((c) => ({ value: c, label: c }))}
          isChecked={(v) => isChecked("color", v)}
          onToggle={(v) => toggleMulti("color", v)}
          columns={2}
        />
      </FilterSection>

      <FilterSection title="その他条件">
        <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={filters.noRepair}
            onChange={(e) => setSingle("noRepair", e.target.checked ? "1" : "")}
            className="h-4 w-4 rounded border-slate-300 text-brand-500 focus:ring-brand-400"
          />
          修復歴なしのみ表示
        </label>
      </FilterSection>
    </div>
  );

  return (
    <div className="container-page py-8">
      <div className="mb-5">
        <nav className="text-xs text-slate-500">
          <span>ホーム</span> <span className="px-1">/</span>{" "}
          <span className="text-slate-700">在庫検索</span>
        </nav>
        <h1 className="mt-1 text-2xl font-black text-slate-900">中古車在庫検索</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        {/* デスクトップ サイドバー */}
        <aside className="hidden lg:block">
          <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-xl border border-slate-200 bg-white p-5 shadow-card">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <SlidersHorizontal className="h-4 w-4 text-brand-500" />
                絞り込み
              </h2>
              {activeCount > 0 && (
                <button
                  onClick={clearAll}
                  className="text-xs font-semibold text-brand-600 hover:underline"
                >
                  すべて解除
                </button>
              )}
            </div>
            {filterPanel}
          </div>
        </aside>

        {/* メイン */}
        <div>
          <div className="mb-4 flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-card">
            <button
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-slate-700 lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" />
              絞り込み
              {activeCount > 0 && (
                <span className="grid h-5 min-w-5 place-items-center rounded-full bg-brand-500 px-1 text-[11px] text-white">
                  {activeCount}
                </span>
              )}
            </button>

            <p className="text-sm text-slate-700">
              <strong className="text-lg font-black text-brand-600">{total}</strong> 台
              <span className="text-slate-400"> 該当</span>
            </p>

            <div className="ml-auto flex items-center gap-2">
              <span className="hidden text-xs text-slate-500 sm:inline">並び替え</span>
              <SelectBox
                value={sort}
                onChange={(v) => setSingle("sort", v)}
                options={SORT_OPTIONS.map((o) => ({ value: o.id, label: o.label }))}
                compact
              />
            </div>
          </div>

          {activeChips.length > 0 && (
            <div className="mb-4 flex flex-wrap gap-2">
              {activeChips.map((chip) => (
                <button
                  key={`${chip.key}-${chip.value}`}
                  onClick={() =>
                    chip.multi
                      ? toggleMulti(chip.key, chip.value)
                      : setSingle(chip.key, "")
                  }
                  className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-brand-200 transition hover:bg-brand-100"
                >
                  {chip.label}
                  <X className="h-3 w-3" />
                </button>
              ))}
              <button
                onClick={clearAll}
                className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold text-slate-500 hover:text-slate-700"
              >
                クリア
              </button>
            </div>
          )}

          {paged.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white py-20 text-center">
              <p className="text-lg font-bold text-slate-700">条件に一致する車両が見つかりませんでした</p>
              <p className="mt-2 text-sm text-slate-500">条件を変更して再度お試しください。</p>
              <button
                onClick={clearAll}
                className="mt-4 rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-600"
              >
                条件をリセット
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {paged.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <Pagination
              current={currentPage}
              total={totalPages}
              onChange={goToPage}
            />
          )}
        </div>
      </div>

      {/* モバイル ドロワー */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 flex w-[85%] max-w-sm flex-col bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 p-4">
              <h2 className="flex items-center gap-2 font-bold text-slate-900">
                <SlidersHorizontal className="h-4 w-4 text-brand-500" /> 絞り込み
              </h2>
              <button onClick={() => setDrawerOpen(false)} aria-label="閉じる">
                <X className="h-5 w-5 text-slate-500" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">{filterPanel}</div>
            <div className="grid grid-cols-2 gap-3 border-t border-slate-200 p-4">
              <button
                onClick={clearAll}
                className="rounded-lg border border-slate-300 py-3 text-sm font-bold text-slate-700"
              >
                条件クリア
              </button>
              <button
                onClick={() => setDrawerOpen(false)}
                className="rounded-lg bg-brand-500 py-3 text-sm font-bold text-white"
              >
                {total}台を見る
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- サブコンポーネント ---------- */

function FilterSection({
  title,
  defaultOpen = false,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-slate-100 pb-4 last:border-0 last:pb-0">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between py-1 text-sm font-bold text-slate-800"
      >
        {title}
        <ChevronDown className={cn("h-4 w-4 text-slate-400 transition", open && "rotate-180")} />
      </button>
      {open && <div className="mt-3">{children}</div>}
    </div>
  );
}

function CheckList({
  items,
  isChecked,
  onToggle,
  columns = 1,
}: {
  items: { value: string; label: string }[];
  isChecked: (v: string) => boolean;
  onToggle: (v: string) => void;
  columns?: number;
}) {
  return (
    <div className={cn("grid gap-1.5", columns === 2 && "grid-cols-2", columns === 3 && "grid-cols-3")}>
      {items.map((it) => (
        <label
          key={it.value}
          className="flex cursor-pointer items-center gap-2 text-sm text-slate-700"
        >
          <input
            type="checkbox"
            checked={isChecked(it.value)}
            onChange={() => onToggle(it.value)}
            className="h-4 w-4 rounded border-slate-300 text-brand-500 focus:ring-brand-400"
          />
          <span className="line-clamp-1">{it.label}</span>
        </label>
      ))}
    </div>
  );
}

function SelectBox({
  value,
  onChange,
  options,
  placeholder,
  compact,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  placeholder?: string;
  compact?: boolean;
}) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          "w-full appearance-none rounded-lg border border-slate-300 bg-white pl-3 pr-8 text-sm text-slate-700 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100",
          compact ? "h-9" : "h-10",
        )}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
    </div>
  );
}

function Pagination({
  current,
  total,
  onChange,
}: {
  current: number;
  total: number;
  onChange: (n: number) => void;
}) {
  const pages: (number | "…")[] = [];
  for (let i = 1; i <= total; i++) {
    if (i === 1 || i === total || Math.abs(i - current) <= 1) pages.push(i);
    else if (pages[pages.length - 1] !== "…") pages.push("…");
  }
  return (
    <div className="mt-8 flex items-center justify-center gap-1.5">
      <button
        onClick={() => onChange(current - 1)}
        disabled={current === 1}
        className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 disabled:opacity-40"
      >
        前へ
      </button>
      {pages.map((p, i) =>
        p === "…" ? (
          <span key={`e-${i}`} className="px-2 text-slate-400">
            …
          </span>
        ) : (
          <button
            key={p}
            onClick={() => onChange(p)}
            className={cn(
              "h-10 w-10 rounded-lg text-sm font-bold transition",
              p === current
                ? "bg-brand-500 text-white"
                : "border border-slate-300 text-slate-700 hover:border-brand-400",
            )}
          >
            {p}
          </button>
        ),
      )}
      <button
        onClick={() => onChange(current + 1)}
        disabled={current === total}
        className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 disabled:opacity-40"
      >
        次へ
      </button>
    </div>
  );
}

/* ---------- アクティブフィルタのチップ生成 ---------- */

interface Chip {
  key: string;
  value: string;
  label: string;
  multi: boolean;
}

function buildChips(f: ReturnType<typeof parseFilters>): Chip[] {
  const chips: Chip[] = [];
  f.makers.forEach((v) => chips.push({ key: "maker", value: v, label: v, multi: true }));
  f.models.forEach((v) => chips.push({ key: "model", value: v, label: v, multi: true }));
  f.bodyTypes.forEach((v) => chips.push({ key: "bodyType", value: v, label: v, multi: true }));
  f.priceRanges.forEach((v) => {
    const r = PRICE_RANGES.find((x) => x.id === v);
    chips.push({ key: "price", value: v, label: r?.label ?? v, multi: true });
  });
  f.useCases.forEach((v) => {
    const u = USE_CASES.find((x) => x.id === v);
    chips.push({ key: "useCase", value: v, label: u?.label ?? v, multi: true });
  });
  f.missions.forEach((v) => chips.push({ key: "mission", value: v, label: v, multi: true }));
  f.fuels.forEach((v) => chips.push({ key: "fuel", value: v, label: v, multi: true }));
  f.drives.forEach((v) => chips.push({ key: "drive", value: v, label: v, multi: true }));
  f.colors.forEach((v) => chips.push({ key: "color", value: v, label: v, multi: true }));
  if (f.yearMin !== undefined)
    chips.push({ key: "yearMin", value: String(f.yearMin), label: `${f.yearMin}年〜`, multi: false });
  if (f.yearMax !== undefined)
    chips.push({ key: "yearMax", value: String(f.yearMax), label: `〜${f.yearMax}年`, multi: false });
  if (f.mileageMax !== undefined)
    chips.push({
      key: "mileageMax",
      value: String(f.mileageMax),
      label: `${formatMileage(f.mileageMax)}以下`,
      multi: false,
    });
  if (f.noRepair) chips.push({ key: "noRepair", value: "1", label: "修復歴なし", multi: false });
  if (f.q) chips.push({ key: "q", value: f.q, label: `"${f.q}"`, multi: false });
  return chips;
}
