import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchResults } from "@/components/search-results";

export const metadata: Metadata = {
  title: "中古車在庫検索",
  description:
    "メーカー・車種・価格帯・ボディタイプ・用途・年式・走行距離などの条件で中古車在庫を検索できます。",
  alternates: { canonical: "/cars" },
};

function ResultsFallback() {
  return (
    <div className="container-page py-20 text-center text-slate-500">
      在庫を読み込んでいます…
    </div>
  );
}

export default function CarsPage() {
  return (
    <Suspense fallback={<ResultsFallback />}>
      <SearchResults />
    </Suspense>
  );
}
