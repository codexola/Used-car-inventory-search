import Link from "next/link";
import { Car } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 text-white">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-500">
              <Car className="h-5 w-5" />
            </span>
            <span className="text-lg font-black">
              Car<span className="text-brand-400">Front</span>
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            在庫管理システムとAPI連携した、
            <br />
            高性能な中古車検索プラットフォーム。
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold text-white">クルマを探す</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/cars" className="hover:text-white">全在庫から探す</Link></li>
            <li><Link href="/cars?bodyType=SUV" className="hover:text-white">SUVから探す</Link></li>
            <li><Link href="/cars?bodyType=軽自動車" className="hover:text-white">軽自動車から探す</Link></li>
            <li><Link href="/cars?bodyType=ミニバン" className="hover:text-white">ミニバンから探す</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold text-white">サポート</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/#company" className="hover:text-white">会社案内</Link></li>
            <li><Link href="/#stores" className="hover:text-white">店舗案内</Link></li>
            <li><Link href="/cars" className="hover:text-white">よくある質問</Link></li>
            <li><Link href="/cars" className="hover:text-white">お問い合わせ</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold text-white">お問い合わせ</h3>
          <p className="mt-4 text-2xl font-black text-white">0120-000-000</p>
          <p className="mt-1 text-sm text-slate-400">受付時間 10:00〜19:00（年中無休）</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 CarFront Demo. これはLancers提案用のデモサイトです。</p>
          <div className="flex gap-4">
            <span>プライバシーポリシー</span>
            <span>利用規約</span>
            <span>特定商取引法</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
