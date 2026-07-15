"use client";

import { Heart } from "lucide-react";
import { useFavorite } from "@/lib/favorites";
import { cn } from "@/lib/utils";

interface FavoriteButtonProps {
  carId: string;
  variant?: "icon" | "full";
  className?: string;
}

export function FavoriteButton({ carId, variant = "icon", className }: FavoriteButtonProps) {
  const { isFavorite, toggle } = useFavorite(carId);

  if (variant === "full") {
    return (
      <button
        type="button"
        onClick={toggle}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm font-bold transition",
          isFavorite
            ? "border-rose-200 bg-rose-50 text-rose-600"
            : "border-slate-300 bg-white text-slate-700 hover:border-rose-300 hover:text-rose-500",
          className,
        )}
        aria-pressed={isFavorite}
      >
        <Heart className={cn("h-5 w-5", isFavorite && "fill-rose-500 text-rose-500")} />
        {isFavorite ? "お気に入り登録済み" : "お気に入りに追加"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle();
      }}
      aria-label="お気に入り"
      aria-pressed={isFavorite}
      className={cn(
        "grid h-9 w-9 place-items-center rounded-full bg-white/90 shadow-sm ring-1 ring-black/5 backdrop-blur transition hover:scale-105",
        className,
      )}
    >
      <Heart
        className={cn(
          "h-[18px] w-[18px] transition",
          isFavorite ? "fill-rose-500 text-rose-500" : "text-slate-400",
        )}
      />
    </button>
  );
}
