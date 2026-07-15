"use client";

import { useState } from "react";
import { Car as CarIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface CarImageProps {
  src: string;
  alt: string;
  className?: string;
  /** フォールバック時のラベル(メーカー名など) */
  label?: string;
  priority?: boolean;
}

/**
 * 車両画像。実写真の読み込みに失敗した場合は
 * ブランドカラーのグラデーション+アイコンにフォールバックし、
 * 常に見栄えの良い状態を保つ(オフラインでも崩れない)。
 */
export function CarImage({ src, alt, className, label }: CarImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={cn(
          "flex flex-col items-center justify-center bg-gradient-to-br from-slate-200 via-slate-100 to-brand-100 text-slate-400",
          className,
        )}
      >
        <CarIcon className="h-10 w-10" strokeWidth={1.5} />
        {label ? (
          <span className="mt-1 text-xs font-medium text-slate-500">{label}</span>
        ) : null}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={cn("object-cover", className)}
    />
  );
}
