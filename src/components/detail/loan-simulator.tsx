"use client";

import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";
import { formatYen } from "@/lib/utils";

const RATE = 0.039; // 実質年率3.9%(デモ用)

export function LoanSimulator({ price }: { price: number }) {
  const [down, setDown] = useState(0);
  const [years, setYears] = useState(5);

  const monthly = useMemo(() => {
    const principal = Math.max(0, price - down);
    const n = years * 12;
    const r = RATE / 12;
    if (principal === 0) return 0;
    const m = (principal * r) / (1 - Math.pow(1 + r, -n));
    return Math.round(m);
  }, [price, down, years]);

  const totalPay = monthly * years * 12 + down;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-card">
      <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
        <Calculator className="h-5 w-5 text-brand-500" /> ローンシミュレーション
      </h3>
      <p className="mt-1 text-xs text-slate-500">実質年率{(RATE * 100).toFixed(1)}%・ボーナス払いなしの概算です。</p>

      <div className="mt-4 space-y-4">
        <div>
          <div className="flex items-center justify-between text-sm">
            <label className="font-semibold text-slate-700">頭金</label>
            <span className="font-bold text-slate-900">{formatYen(down)}円</span>
          </div>
          <input
            type="range"
            min={0}
            max={price}
            step={50000}
            value={down}
            onChange={(e) => setDown(Number(e.target.value))}
            className="mt-2 w-full accent-brand-500"
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-slate-700">支払回数</label>
          <div className="mt-2 flex flex-wrap gap-2">
            {[3, 5, 7, 10].map((y) => (
              <button
                key={y}
                onClick={() => setYears(y)}
                className={
                  "rounded-lg px-3 py-1.5 text-sm font-bold transition " +
                  (years === y
                    ? "bg-brand-500 text-white"
                    : "border border-slate-300 text-slate-700 hover:border-brand-400")
                }
              >
                {y}年
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-lg bg-brand-50 p-4 text-center">
        <p className="text-xs text-slate-600">月々のお支払い（{years * 12}回）</p>
        <p className="text-3xl font-black text-brand-600">
          {formatYen(monthly)}
          <span className="text-base">円/月</span>
        </p>
        <p className="mt-1 text-xs text-slate-500">支払総額 約 {formatYen(totalPay)}円</p>
      </div>
    </div>
  );
}
