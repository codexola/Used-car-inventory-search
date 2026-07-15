import Link from "next/link";
import {
  Search,
  ChevronRight,
  Car,
  CarFront,
  Bus,
  Truck,
  CarTaxiFront,
  Caravan,
  Users,
  Mountain,
  Briefcase,
  Star,
  Heart,
  Sparkles,
  ShieldCheck,
  RefreshCw,
  BadgeCheck,
  MapPin,
  Phone,
  ArrowRight,
} from "lucide-react";
import { SearchPanel } from "@/components/home/search-panel";
import { CarCard } from "@/components/car-card";
import { BODY_TYPES, PRICE_RANGES, USE_CASES } from "@/data/filters";
import { CARS, STORES, TOTAL_STOCK } from "@/data/cars";
import type { BodyType } from "@/data/types";

const BODY_ICON: Record<BodyType, React.ComponentType<{ className?: string }>> = {
  軽自動車: Car,
  コンパクトカー: CarFront,
  ミニバン: Caravan,
  SUV: Truck,
  "セダン・その他": CarTaxiFront,
  スポーツタイプ: Bus,
};

const USE_CASE_ICON: Record<string, React.ComponentType<{ className?: string }>> = {
  commute: Briefcase,
  family: Users,
  active: Mountain,
  work: Truck,
  kodawari: Star,
  kawaii: Heart,
  joshi: Sparkles,
};

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-900">
      <Search className="h-5 w-5 text-brand-500" />
      {children}
    </h3>
  );
}

export default function HomePage() {
  const featured = [...CARS]
    .sort((a, b) => Number(b.isSalePrice) - Number(a.isSalePrice))
    .slice(0, 8);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-900">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900 to-brand-900/60" />
        <div className="container-page relative grid gap-8 py-16 lg:grid-cols-2 lg:py-24">
          <div className="animate-fade-in">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-brand-200 ring-1 ring-white/15">
              <RefreshCw className="h-3.5 w-3.5" /> 在庫管理システムとAPI連携・リアルタイム更新
            </span>
            <h1 className="mt-5 text-4xl font-black leading-tight text-white sm:text-5xl">
              あなたにぴったりの
              <br />
              <span className="text-brand-400">一台</span>が、すぐ見つかる。
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-slate-300">
              メーカー・価格帯・ボディタイプ・用途から、
              高速検索。全車両を第三者機関が品質評価済み、安心の保証付きです。
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/cars"
                className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-600"
              >
                在庫をすべて見る
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#search"
                className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-6 py-3 text-sm font-bold text-white ring-1 ring-white/20 transition hover:bg-white/20"
              >
                条件から探す
              </a>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 self-center">
            {[
              { n: CARS.length, l: "掲載中の車両" },
              { n: TOTAL_STOCK, l: "総在庫台数" },
              { n: 5, l: "全国の店舗" },
            ].map((s) => (
              <div
                key={s.l}
                className="rounded-xl bg-white/5 p-5 text-center ring-1 ring-white/10 backdrop-blur"
              >
                <p className="text-3xl font-black text-white sm:text-4xl">{s.n}</p>
                <p className="mt-1 text-xs text-slate-300">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Search セクション(添付UI再現) */}
      <section id="search" className="bg-slate-100 py-12">
        <div className="container-page">
          <div className="mb-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h2 className="text-3xl font-black text-brand-500">
              Search <span className="text-lg font-bold text-slate-800">全車両で探す</span>
            </h2>
            <div className="ml-auto flex flex-wrap items-baseline gap-x-4 text-sm text-slate-600">
              <span>
                ホームページ掲載中{" "}
                <strong className="text-xl font-black text-brand-500">{CARS.length}</strong> 台
              </span>
              <span>
                総在庫台数{" "}
                <strong className="text-xl font-black text-slate-900">{TOTAL_STOCK}</strong> 台
              </span>
              <Link href="/cars" className="text-brand-600 underline decoration-dotted underline-offset-2">
                非掲載在庫情報についてはお問い合わせください
              </Link>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {/* メーカー・車種 */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
              <SectionTitle>メーカー・車種で探す</SectionTitle>
              <SearchPanel />
            </div>

            {/* 予算 */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
              <SectionTitle>予算で探す</SectionTitle>
              <div className="flex flex-wrap gap-2.5">
                {PRICE_RANGES.map((p) => (
                  <Link
                    key={p.id}
                    href={`/cars?price=${p.id}`}
                    className="inline-flex items-center gap-1 rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-brand-400 hover:bg-brand-50 hover:text-brand-700"
                  >
                    {p.label}
                    <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                  </Link>
                ))}
              </div>
            </div>

            {/* ボディタイプ */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
              <SectionTitle>ボディタイプで探す</SectionTitle>
              <div className="grid grid-cols-3 gap-3">
                {BODY_TYPES.map((b) => {
                  const Icon = BODY_ICON[b.id];
                  return (
                    <Link
                      key={b.id}
                      href={`/cars?bodyType=${encodeURIComponent(b.id)}`}
                      className="flex flex-col items-center gap-2 rounded-xl border border-slate-200 py-4 text-center transition hover:border-brand-400 hover:bg-brand-50"
                    >
                      <Icon className="h-8 w-8 text-brand-500" />
                      <span className="text-sm font-bold text-slate-700">{b.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* 用途・ライフスタイル */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card" id="usecase">
              <SectionTitle>用途・ライフスタイルで探す</SectionTitle>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {USE_CASES.map((u) => {
                  const Icon = USE_CASE_ICON[u.id];
                  return (
                    <Link
                      key={u.id}
                      href={`/cars?useCase=${u.id}`}
                      className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 transition hover:border-brand-400 hover:bg-brand-50"
                    >
                      <Icon className="h-6 w-6 shrink-0 text-brand-500" />
                      <span className="text-sm font-bold text-slate-700">{u.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* おすすめ車両 */}
      <section className="py-14">
        <div className="container-page">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <p className="text-sm font-bold text-brand-500">PICK UP</p>
              <h2 className="text-2xl font-black text-slate-900">今週のおすすめ車両</h2>
            </div>
            <Link
              href="/cars"
              className="inline-flex items-center gap-1 text-sm font-bold text-brand-600 hover:text-brand-700"
            >
              すべて見る <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {featured.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </div>
      </section>

      {/* 選ばれる理由 (会社案内) */}
      <section id="company" className="bg-white py-14">
        <div className="container-page">
          <div className="mb-8 text-center">
            <p className="text-sm font-bold text-brand-500">WHY CARFRONT</p>
            <h2 className="text-2xl font-black text-slate-900">CarFrontが選ばれる理由</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: RefreshCw,
                title: "リアルタイム在庫連携",
                desc: "在庫管理システムとREST APIで連携し、5分毎に自動同期。掲載情報は常に最新の状態を保ちます。",
              },
              {
                icon: BadgeCheck,
                title: "全車 第三者機関で品質評価",
                desc: "修復歴・車両状態を専門機関がチェック。評価書付きで、はじめての方でも安心してお選びいただけます。",
              },
              {
                icon: ShieldCheck,
                title: "充実の保証とアフター",
                desc: "全車1年間走行無制限保証付き。全国の提携工場でアフターメンテナンスにも対応します。",
              },
            ].map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-500 text-white">
                  <f.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 店舗案内 */}
      <section id="stores" className="py-14">
        <div className="container-page">
          <div className="mb-6">
            <p className="text-sm font-bold text-brand-500">STORES</p>
            <h2 className="text-2xl font-black text-slate-900">店舗案内</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {STORES.map((s) => (
              <div
                key={s.name}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-card"
              >
                <h3 className="text-base font-bold text-slate-900">{s.name}</h3>
                <p className="mt-2 flex items-start gap-1.5 text-sm text-slate-600">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                  {s.address}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
                  <Phone className="h-4 w-4 shrink-0 text-brand-500" />
                  {s.tel}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
