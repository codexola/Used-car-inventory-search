"use client";

import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";
import { useFavorites } from "@/lib/favorites";
import { CARS } from "@/data/cars";
import { CarCard } from "@/components/car-card";

export default function FavoritesPage() {
  const { ids, ready } = useFavorites();
  const cars = CARS.filter((c) => ids.includes(c.id));

  return (
    <div className="container-page py-10">
      <div className="mb-6 flex items-center gap-2">
        <Heart className="h-6 w-6 text-rose-500" />
        <h1 className="text-2xl font-black text-slate-900">お気に入り一覧</h1>
        {ready && (
          <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-sm font-bold text-rose-600">
            {cars.length}台
          </span>
        )}
      </div>

      {!ready ? (
        <p className="py-20 text-center text-slate-500">読み込み中…</p>
      ) : cars.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white py-20 text-center">
          <Heart className="mx-auto h-12 w-12 text-slate-300" />
          <p className="mt-4 text-lg font-bold text-slate-700">お気に入りはまだありません</p>
          <p className="mt-2 text-sm text-slate-500">
            気になる車両の
            <Heart className="mx-1 inline h-4 w-4 text-rose-400" />
            を押すと、ここに保存されます。
          </p>
          <Link
            href="/cars"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-brand-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-600"
          >
            在庫を探す <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      )}
    </div>
  );
}
