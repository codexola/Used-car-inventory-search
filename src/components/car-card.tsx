import Link from "next/link";
import { Calendar, Gauge, MapPin, Settings2, Fuel } from "lucide-react";
import type { Car } from "@/data/types";
import { formatManYen, formatMileage } from "@/lib/utils";
import { CarImage } from "@/components/car-image";
import { FavoriteButton } from "@/components/favorite-button";

interface CarCardProps {
  car: Car;
}

export function CarCard({ car }: CarCardProps) {
  return (
    <Link
      href={`/cars/${car.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card transition duration-200 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card-hover"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <CarImage
          src={car.images[0]?.url ?? ""}
          alt={`${car.maker} ${car.model}`}
          label={car.maker}
          className="h-full w-full transition duration-300 group-hover:scale-105"
        />
        <div className="absolute left-0 top-0 flex flex-col gap-1 p-2">
          {car.isNew && (
            <span className="rounded bg-brand-500 px-2 py-0.5 text-[11px] font-bold text-white shadow">
              新着
            </span>
          )}
          {car.isSalePrice && (
            <span className="rounded bg-rose-500 px-2 py-0.5 text-[11px] font-bold text-white shadow">
              特選価格
            </span>
          )}
          {car.repairHistory ? null : (
            <span className="rounded bg-emerald-500 px-2 py-0.5 text-[11px] font-bold text-white shadow">
              修復歴なし
            </span>
          )}
        </div>
        <div className="absolute right-2 top-2">
          <FavoriteButton carId={car.id} />
        </div>
        {car.stockStatus !== "在庫あり" && (
          <div className="absolute bottom-2 left-2 rounded bg-slate-900/80 px-2 py-0.5 text-[11px] font-bold text-white">
            {car.stockStatus}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-semibold text-slate-500">
          {car.maker} ・ {car.bodyType}
        </p>
        <h3 className="mt-0.5 line-clamp-1 text-[15px] font-bold text-slate-900">
          {car.model} <span className="text-slate-500">{car.grade}</span>
        </h3>

        <div className="mt-3 flex items-end justify-between">
          <div>
            <span className="text-xs text-slate-500">支払総額</span>
            <p className="text-2xl font-black leading-none text-brand-600">
              {formatManYen(car.price)}
            </p>
          </div>
          <span className="text-xs text-slate-400">
            本体 {formatManYen(car.bodyPrice)}
          </span>
        </div>

        <dl className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 border-t border-slate-100 pt-3 text-xs text-slate-600">
          <div className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-slate-400" />
            {car.year}年
          </div>
          <div className="flex items-center gap-1.5">
            <Gauge className="h-3.5 w-3.5 text-slate-400" />
            {formatMileage(car.mileage)}
          </div>
          <div className="flex items-center gap-1.5">
            <Settings2 className="h-3.5 w-3.5 text-slate-400" />
            {car.mission}
          </div>
          <div className="flex items-center gap-1.5">
            <Fuel className="h-3.5 w-3.5 text-slate-400" />
            {car.fuel}
          </div>
        </dl>

        <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
          <MapPin className="h-3.5 w-3.5 text-slate-400" />
          <span className="line-clamp-1">{car.store.name}</span>
        </div>
      </div>
    </Link>
  );
}
