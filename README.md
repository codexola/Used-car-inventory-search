# Used-car-inventory-search

在庫管理システムと **API連携** することを前提に設計した、中古車在庫検索プラットフォーム（Goo-net / カーセンサー 風）のフロントエンド実装です。Lancers 提案用のデモとして、検索トップ・在庫一覧・車両詳細まで実際に操作できます。

現状はリアルなモックデータで動作し、在庫API → PostgreSQL キャッシュ → 検索 という本番構成に差し替えやすい形でロジックを分離しています。

## 主な機能

- **検索トップ** (`/`): メーカー・車種 / 予算 / ボディタイプ / 用途・ライフスタイルから探すUI
- **在庫一覧** (`/cars`): 10カテゴリの絞り込み、6種の並び替え、ページング、URLクエリと同期（共有・SEOに強い）、モバイル用ドロワー
- **車両詳細** (`/cars/[id]`): 画像ギャラリー、スペック表、装備、店舗情報＋地図枠、ローンシミュレーション、問い合わせ / 来店予約フォーム、関連車両
- **お気に入り** (`/favorites`): localStorage 保存、ヘッダーにバッジ表示
- **SEO**: SSR/SSG、OGP、Schema.org（Vehicle）JSON-LD、`sitemap.xml`、`robots.txt`
- 画像は読み込み失敗時にブランドカラーのプレースホルダへフォールバック（オフラインでも崩れない）

## 技術構成

- [Next.js 15](https://nextjs.org/)（App Router / SSR / SSG）
- React 19 / TypeScript
- Tailwind CSS 3
- lucide-react（アイコン）

## セットアップ

```bash
npm install
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

本番ビルド:

```bash
npm run build
npm start
```

## ディレクトリ構成

```
src/
├─ app/
│  ├─ page.tsx              # 検索トップ
│  ├─ cars/page.tsx         # 在庫一覧
│  ├─ cars/[id]/page.tsx    # 車両詳細（SSG + JSON-LD）
│  ├─ favorites/page.tsx    # お気に入り
│  ├─ sitemap.ts / robots.ts
│  └─ layout.tsx / globals.css
├─ components/              # UI（カード、ヘッダー、ギャラリー、フォーム等）
├─ data/                    # 型定義・モック在庫・フィルタ定義
└─ lib/                     # 検索ロジック・お気に入り・整形ユーティリティ
```

## API連携への差し替え

検索・整形ロジックは `src/lib/search.ts`、データは `src/data/cars.ts` に分離しています。本番では以下を差し替えるだけで移行できます。

1. 在庫管理システムの REST API（`GET /cars` 等）を認証付きで取得
2. 定期同期（5分毎）または Webhook で PostgreSQL（Prisma）へキャッシュ
3. `src/data/cars.ts` のモックを、DB から取得する Server Component / Route Handler に置換
4. 問い合わせフォームを `POST /api/inquiry`（メール: Resend/SendGrid、Slack/Chatwork/CRM 連携）へ接続

## Vercel へのデプロイ

1. このリポジトリを GitHub に push
2. [Vercel](https://vercel.com/new) で当該リポジトリを Import
3. Framework は自動で **Next.js** と検出されます（追加設定不要）
4. `Deploy` を実行すると本番URLが発行されます

---

> 本リポジトリは提案用のデモです。実データ・実APIとの連携、管理画面、フォーム送信バックエンドは次フェーズで実装します。
