"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Rotate3d } from "lucide-react";
import type { CarImage as CarImageType } from "@/data/types";
import { CarImage } from "@/components/car-image";
import { cn } from "@/lib/utils";

export function Gallery({ images, label }: { images: CarImageType[]; label: string }) {
  const [index, setIndex] = useState(0);
  const active = images[index];

  const go = (dir: number) =>
    setIndex((i) => (i + dir + images.length) % images.length);

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100 sm:aspect-[16/10]">
        <CarImage
          src={active?.url ?? ""}
          alt={`${label} ${active?.label ?? ""}`}
          label={label}
          className="h-full w-full"
        />
        <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white">
          {active?.label}
        </span>
        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-brand-500 px-3 py-1 text-xs font-bold text-white">
          <Rotate3d className="h-3.5 w-3.5" /> 360°ビュー対応
        </span>
        <button
          onClick={() => go(-1)}
          aria-label="前の画像"
          className="absolute left-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-slate-700 shadow transition hover:bg-white"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={() => go(1)}
          aria-label="次の画像"
          className="absolute right-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-slate-700 shadow transition hover:bg-white"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
        <span className="absolute bottom-3 right-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white">
          {index + 1} / {images.length}
        </span>
      </div>

      <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
        {images.map((img, i) => (
          <button
            key={img.id}
            onClick={() => setIndex(i)}
            className={cn(
              "relative aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-lg ring-2 transition",
              i === index ? "ring-brand-500" : "ring-transparent hover:ring-slate-300",
            )}
          >
            <CarImage src={img.url} alt={img.label} label={label} className="h-full w-full" />
          </button>
        ))}
      </div>
    </div>
  );
}
