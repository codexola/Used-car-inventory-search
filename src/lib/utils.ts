import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** 円 → 万円表記 (例: 1_250_000 → "125万円") */
export function formatManYen(yen: number): string {
  const man = yen / 10000;
  const rounded = Math.round(man * 10) / 10;
  const label = Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
  return `${label}万円`;
}

/** 円 → カンマ区切り (例: 1_250_000 → "1,250,000") */
export function formatYen(yen: number): string {
  return yen.toLocaleString("ja-JP");
}

/** 走行距離表記 (例: 52000 → "5.2万km", 8000 → "8,000km") */
export function formatMileage(km: number): string {
  if (km >= 10000) {
    const man = Math.round((km / 10000) * 10) / 10;
    return `${man}万km`;
  }
  return `${km.toLocaleString("ja-JP")}km`;
}
