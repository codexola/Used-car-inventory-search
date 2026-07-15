"use client";

import Link from "next/link";
import { useState } from "react";
import { Car, Heart, Menu, Phone, X } from "lucide-react";
import { useFavorites } from "@/lib/favorites";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "トップ" },
  { href: "/cars", label: "在庫を探す" },
  { href: "/#usecase", label: "用途から探す" },
  { href: "/#company", label: "会社案内" },
];

export function Header() {
  const { count, ready } = useFavorites();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-500 text-white">
            <Car className="h-5 w-5" />
          </span>
          <span className="text-lg font-black tracking-tight text-slate-900">
            Car<span className="text-brand-500">Front</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-slate-600 transition hover:text-brand-600"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="tel:0120000000"
            className="hidden items-center gap-2 rounded-lg px-2 py-1 text-right sm:flex"
          >
            <Phone className="h-4 w-4 text-brand-500" />
            <span className="leading-tight">
              <span className="block text-[11px] text-slate-500">お電話でのお問い合わせ</span>
              <span className="block text-base font-black text-slate-900">0120-000-000</span>
            </span>
          </a>

          <Link
            href="/favorites"
            className="relative inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-700 transition hover:border-rose-300 hover:text-rose-500"
          >
            <Heart className="h-4 w-4" />
            <span className="hidden sm:inline">お気に入り</span>
            {ready && count > 0 && (
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-rose-500 px-1 text-[11px] font-bold text-white">
                {count}
              </span>
            )}
          </Link>

          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 text-slate-700 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="メニュー"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "overflow-hidden border-t border-slate-100 md:hidden",
          open ? "max-h-72" : "max-h-0",
          "transition-all duration-300",
        )}
      >
        <nav className="container-page flex flex-col py-2">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-slate-100 py-3 text-sm font-semibold text-slate-700"
            >
              {item.label}
            </Link>
          ))}
          <a href="tel:0120000000" className="py-3 text-sm font-bold text-brand-600">
            0120-000-000 に電話する
          </a>
        </nav>
      </div>
    </header>
  );
}
