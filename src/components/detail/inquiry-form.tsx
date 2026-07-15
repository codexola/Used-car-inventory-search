"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

const TYPES = ["来店予約", "見積依頼", "在庫確認", "ローン相談", "その他"] as const;

export function InquiryForm({ carName }: { carName: string }) {
  const [type, setType] = useState<(typeof TYPES)[number]>("来店予約");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    // デモ: 実案件では POST /api/inquiry → メール(Resend/SendGrid)+Slack/Chatwork/CRM 連携
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 700);
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
        <h3 className="mt-3 text-lg font-bold text-slate-900">送信が完了しました</h3>
        <p className="mt-2 text-sm text-slate-600">
          お問い合わせありがとうございます。担当者より1営業日以内にご連絡いたします。
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-4 text-sm font-semibold text-brand-600 hover:underline"
        >
          別の内容で問い合わせる
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-xl border border-slate-200 bg-white p-6 shadow-card">
      <h3 className="text-lg font-bold text-slate-900">この車両について問い合わせる</h3>
      <p className="mt-1 text-sm text-slate-500">{carName}</p>

      <div className="mt-4 space-y-4">
        <Field label="お問い合わせ種別" required>
          <div className="flex flex-wrap gap-2">
            {TYPES.map((t) => (
              <button
                type="button"
                key={t}
                onClick={() => setType(t)}
                className={
                  "rounded-lg px-3 py-1.5 text-sm font-bold transition " +
                  (type === t
                    ? "bg-brand-500 text-white"
                    : "border border-slate-300 text-slate-700 hover:border-brand-400")
                }
              >
                {t}
              </button>
            ))}
          </div>
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="お名前" required>
            <input required className={inputCls} placeholder="山田 太郎" />
          </Field>
          <Field label="電話番号" required>
            <input required type="tel" className={inputCls} placeholder="090-1234-5678" />
          </Field>
        </div>

        <Field label="メールアドレス" required>
          <input required type="email" className={inputCls} placeholder="taro@example.com" />
        </Field>

        {(type === "来店予約") && (
          <Field label="ご希望日時">
            <input type="datetime-local" className={inputCls} />
          </Field>
        )}

        <Field label="ご相談内容">
          <textarea
            rows={4}
            className={inputCls}
            placeholder="現車確認をしたい、値引き相談、下取りについて など"
          />
        </Field>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-500 py-3.5 text-sm font-bold text-white transition hover:bg-brand-600 disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        {submitting ? "送信中…" : "無料で問い合わせる"}
      </button>
      <p className="mt-3 text-center text-xs text-slate-400">
        送信内容はメール・Slack・CRMへ自動連携されます（デモ）
      </p>
    </form>
  );
}

const inputCls =
  "w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100";

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-slate-700">
        {label}
        {required && <span className="ml-1 text-rose-500">*</span>}
      </label>
      {children}
    </div>
  );
}
