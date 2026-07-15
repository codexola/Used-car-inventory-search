import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Calendar,
  Gauge,
  Settings2,
  Fuel,
  ShieldCheck,
  MapPin,
  Phone,
  MessageCircle,
  CalendarCheck,
  Check,
  ChevronRight,
} from "lucide-react";
import { getCarById, getRelatedCars, CARS } from "@/data/cars";
import { formatManYen, formatYen, formatMileage } from "@/lib/utils";
import { Gallery } from "@/components/detail/gallery";
import { LoanSimulator } from "@/components/detail/loan-simulator";
import { InquiryForm } from "@/components/detail/inquiry-form";
import { FavoriteButton } from "@/components/favorite-button";
import { CarCard } from "@/components/car-card";

export function generateStaticParams() {
  return CARS.map((c) => ({ id: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const car = getCarById(id);
  if (!car) return { title: "車両が見つかりません" };
  const title = `${car.maker} ${car.model} ${car.grade} (${car.year}年式)`;
  const description = `${title} 支払総額${formatManYen(car.price)}。走行${formatMileage(
    car.mileage,
  )}／${car.fuel}／${car.mission}。${car.store.name}在庫。`;
  return {
    title,
    description,
    alternates: { canonical: `/cars/${car.id}` },
    openGraph: {
      title,
      description,
      images: car.images.slice(0, 1).map((i) => i.url),
    },
  };
}

export default async function CarDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const car = getCarById(id);
  if (!car) notFound();

  const related = getRelatedCars(car);
  const carName = `${car.maker} ${car.model} ${car.grade}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Vehicle",
    name: carName,
    brand: { "@type": "Brand", name: car.maker },
    model: car.model,
    vehicleModelDate: String(car.year),
    mileageFromOdometer: { "@type": "QuantitativeValue", value: car.mileage, unitCode: "KMT" },
    fuelType: car.fuel,
    vehicleTransmission: car.mission,
    color: car.color,
    image: car.images.map((i) => i.url),
    offers: {
      "@type": "Offer",
      price: car.price,
      priceCurrency: "JPY",
      availability:
        car.stockStatus === "在庫あり"
          ? "https://schema.org/InStock"
          : "https://schema.org/LimitedAvailability",
      seller: { "@type": "AutoDealer", name: car.store.name },
    },
  };

  return (
    <div className="bg-slate-100 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="container-page pt-6">
        <nav className="flex flex-wrap items-center gap-1 text-xs text-slate-500">
          <Link href="/" className="hover:text-brand-600">ホーム</Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/cars" className="hover:text-brand-600">在庫検索</Link>
          <ChevronRight className="h-3 w-3" />
          <Link href={`/cars?maker=${encodeURIComponent(car.maker)}`} className="hover:text-brand-600">
            {car.maker}
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-slate-700">{car.model}</span>
        </nav>
      </div>

      <div className="container-page mt-4 grid gap-8 lg:grid-cols-[1fr_360px]">
        {/* 左カラム */}
        <div className="min-w-0">
          <div className="mb-3">
            <p className="text-sm font-semibold text-slate-500">
              {car.maker}・{car.bodyType}
              {car.isSalePrice && (
                <span className="ml-2 rounded bg-rose-500 px-2 py-0.5 text-[11px] font-bold text-white">
                  特選価格
                </span>
              )}
            </p>
            <h1 className="text-2xl font-black text-slate-900 sm:text-3xl">
              {car.model} <span className="text-xl text-slate-600">{car.grade}</span>
            </h1>
          </div>

          <Gallery images={car.images} label={carName} />

          {/* 主要スペック */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <SpecHighlight icon={Calendar} label="年式" value={`${car.year}年`} />
            <SpecHighlight icon={Gauge} label="走行距離" value={formatMileage(car.mileage)} />
            <SpecHighlight icon={Settings2} label="ミッション" value={car.mission} />
            <SpecHighlight icon={Fuel} label="燃料" value={car.fuel} />
          </div>

          {/* 車両情報テーブル */}
          <Section title="車両情報">
            <dl className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
              <SpecRow label="メーカー" value={car.maker} />
              <SpecRow label="車名" value={car.model} />
              <SpecRow label="グレード" value={car.grade} />
              <SpecRow label="ボディタイプ" value={car.bodyType} />
              <SpecRow label="年式" value={`${car.year}年`} />
              <SpecRow label="走行距離" value={formatMileage(car.mileage)} />
              <SpecRow label="車検" value={car.inspection} />
              <SpecRow
                label="修復歴"
                value={car.repairHistory ? "あり" : "なし"}
                highlight={!car.repairHistory}
              />
              <SpecRow label="ミッション" value={car.mission} />
              <SpecRow label="駆動方式" value={car.drive} />
              <SpecRow label="燃料" value={car.fuel} />
              <SpecRow label="排気量" value={`${car.displacement.toLocaleString()}cc`} />
              <SpecRow label="乗車定員" value={`${car.seats}名`} />
              <SpecRow label="ドア数" value={`${car.doors}ドア`} />
              <SpecRow label="ボディカラー" value={car.color} />
              <SpecRow label="カタログ燃費" value={`${car.fuelEconomy}km/L`} />
              <SpecRow label="保証" value={car.warranty} />
              <SpecRow label="在庫状況" value={car.stockStatus} />
            </dl>
          </Section>

          {/* 装備 */}
          <Section title="装備・オプション">
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {car.equipment.map((e) => (
                <li key={e} className="flex items-center gap-2 text-sm text-slate-700">
                  <Check className="h-4 w-4 shrink-0 text-emerald-500" />
                  {e}
                </li>
              ))}
            </ul>
          </Section>

          {/* 車両説明 */}
          <Section title="車両説明">
            <p className="text-sm leading-relaxed text-slate-700">{car.description}</p>
          </Section>

          {/* 店舗情報 */}
          <Section title="店舗情報">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <h3 className="text-base font-bold text-slate-900">{car.store.name}</h3>
                <p className="mt-2 flex items-start gap-1.5 text-sm text-slate-600">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                  {car.store.address}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
                  <Phone className="h-4 w-4 shrink-0 text-brand-500" />
                  {car.store.tel}
                </p>
                <p className="mt-3 text-xs text-slate-500">営業時間 10:00〜19:00（年中無休）</p>
              </div>
              <div className="relative grid min-h-[160px] place-items-center overflow-hidden rounded-lg bg-gradient-to-br from-slate-200 to-slate-300">
                <div className="text-center text-slate-500">
                  <MapPin className="mx-auto h-8 w-8 text-brand-500" />
                  <p className="mt-1 text-xs">地図表示エリア（Google Maps連携）</p>
                  <p className="text-[11px]">{car.store.area}</p>
                </div>
              </div>
            </div>
          </Section>
        </div>

        {/* 右サイドバー */}
        <aside>
          <div className="sticky top-20 space-y-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-card">
              {car.stockStatus !== "在庫あり" && (
                <span className="mb-2 inline-block rounded bg-slate-900/80 px-2 py-0.5 text-xs font-bold text-white">
                  {car.stockStatus}
                </span>
              )}
              <p className="text-sm text-slate-500">支払総額</p>
              <p className="text-4xl font-black leading-tight text-brand-600">
                {formatManYen(car.price)}
              </p>
              <p className="text-sm text-slate-500">
                車両本体 {formatYen(car.bodyPrice)}円
              </p>

              <div className="mt-4 space-y-2.5">
                <a
                  href="#inquiry"
                  className="flex items-center justify-center gap-2 rounded-lg bg-brand-500 py-3.5 text-sm font-bold text-white transition hover:bg-brand-600"
                >
                  <CalendarCheck className="h-4 w-4" /> 無料見積・来店予約
                </a>
                <a
                  href="#inquiry"
                  className="flex items-center justify-center gap-2 rounded-lg border border-slate-300 py-3 text-sm font-bold text-slate-700 transition hover:border-brand-400"
                >
                  <MessageCircle className="h-4 w-4 text-[#06C755]" /> LINEで相談
                </a>
                <a
                  href={`tel:${car.store.tel.replace(/-/g, "")}`}
                  className="flex items-center justify-center gap-2 rounded-lg border border-slate-300 py-3 text-sm font-bold text-slate-700 transition hover:border-brand-400"
                >
                  <Phone className="h-4 w-4 text-brand-500" /> 電話で問い合わせ
                </a>
                <FavoriteButton carId={car.id} variant="full" className="w-full" />
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-lg bg-emerald-50 p-3 text-xs text-emerald-700">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                {car.warranty}・第三者機関の品質評価書付き
              </div>
            </div>

            <LoanSimulator price={car.price} />
          </div>
        </aside>
      </div>

      {/* 問い合わせフォーム */}
      <div id="inquiry" className="container-page mt-10 scroll-mt-20">
        <InquiryForm carName={carName} />
      </div>

      {/* 関連車両 */}
      {related.length > 0 && (
        <div className="container-page mt-12">
          <h2 className="mb-4 text-xl font-black text-slate-900">この車両を見た人におすすめ</h2>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {related.map((c) => (
              <CarCard key={c.id} car={c} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function SpecHighlight({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 text-center shadow-card">
      <Icon className="mx-auto h-5 w-5 text-brand-500" />
      <p className="mt-1 text-[11px] text-slate-500">{label}</p>
      <p className="text-sm font-bold text-slate-900">{value}</p>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-card">
      <h2 className="mb-4 border-l-4 border-brand-500 pl-3 text-lg font-black text-slate-900">
        {title}
      </h2>
      {children}
    </section>
  );
}

function SpecRow({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex justify-between gap-4 border-b border-slate-100 py-2.5 text-sm">
      <dt className="shrink-0 text-slate-500">{label}</dt>
      <dd className={"text-right font-semibold " + (highlight ? "text-emerald-600" : "text-slate-800")}>
        {value}
      </dd>
    </div>
  );
}
