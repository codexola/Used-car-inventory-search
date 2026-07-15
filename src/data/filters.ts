import type {
  Maker,
  PriceRange,
  BodyTypeOption,
  UseCaseOption,
  Mission,
  Fuel,
  Drive,
} from "./types";

export const MAKERS: Maker[] = [
  { id: "toyota", name: "トヨタ", models: ["プリウス", "アクア", "ヤリス", "ヴォクシー", "ルーミー", "ライズ", "カローラ", "アルファード"] },
  { id: "honda", name: "ホンダ", models: ["フィット", "ヴェゼル", "フリード", "N-BOX", "ステップワゴン", "シビック"] },
  { id: "nissan", name: "日産", models: ["ノート", "セレナ", "デイズ", "エクストレイル", "ルークス", "オーラ"] },
  { id: "mazda", name: "マツダ", models: ["CX-5", "CX-30", "MAZDA2", "ロードスター", "CX-8"] },
  { id: "subaru", name: "スバル", models: ["フォレスター", "インプレッサ", "レヴォーグ", "レガシィ"] },
  { id: "suzuki", name: "スズキ", models: ["スペーシア", "ハスラー", "ワゴンR", "ジムニー", "スイフト"] },
  { id: "daihatsu", name: "ダイハツ", models: ["タント", "ムーヴ", "ロッキー", "ミラ", "タフト"] },
  { id: "mitsubishi", name: "三菱", models: ["デリカD:5", "アウトランダー", "eKワゴン"] },
  { id: "lexus", name: "レクサス", models: ["RX", "NX", "UX", "IS"] },
  { id: "bmw", name: "BMW", models: ["3シリーズ", "X1", "X3", "1シリーズ"] },
];

export const BODY_TYPES: BodyTypeOption[] = [
  { id: "軽自動車", label: "軽自動車", desc: "維持費が安く街乗りに最適" },
  { id: "コンパクトカー", label: "コンパクトカー", desc: "取り回しやすく低燃費" },
  { id: "ミニバン", label: "ミニバン", desc: "多人数・大容量で家族向け" },
  { id: "SUV", label: "SUV", desc: "アウトドア・悪路にも強い" },
  { id: "セダン・その他", label: "セダン・その他", desc: "上質な乗り心地と走行安定性" },
  { id: "スポーツタイプ", label: "スポーツタイプ", desc: "走りを楽しむクーペ・オープン" },
];

export const USE_CASES: UseCaseOption[] = [
  { id: "commute", label: "通勤・通学・お出かけ", desc: "毎日使える低燃費コンパクト" },
  { id: "family", label: "家族のため スライドドア", desc: "乗り降りラクなスライドドア車" },
  { id: "active", label: "アクティブ派のSUV", desc: "週末のレジャーにぴったり" },
  { id: "work", label: "働く車の軽トラ・軽バン", desc: "仕事に頼れる商用モデル" },
  { id: "kodawari", label: "とことんこだわりたい", desc: "上級グレード・希少装備" },
  { id: "kawaii", label: "カワイイ", desc: "デザイン重視のかわいい一台" },
  { id: "joshi", label: "女子力の高い車", desc: "内外装おしゃれで扱いやすい" },
];

export const PRICE_RANGES: PriceRange[] = [
  { id: "u80", label: "80万円以下", max: 800000 },
  { id: "80-100", label: "80〜100万円", min: 800000, max: 1000000 },
  { id: "100-120", label: "100〜120万円", min: 1000000, max: 1200000 },
  { id: "120-150", label: "120〜150万円", min: 1200000, max: 1500000 },
  { id: "150-200", label: "150〜200万円", min: 1500000, max: 2000000 },
  { id: "200-250", label: "200〜250万円", min: 2000000, max: 2500000 },
  { id: "o250", label: "250万円以上", min: 2500000 },
];

export const MISSIONS: Mission[] = ["AT", "CVT", "MT"];
export const FUELS: Fuel[] = ["ガソリン", "ハイブリッド", "軽油", "EV"];
export const DRIVES: Drive[] = ["FF", "FR", "4WD"];
export const COLORS = [
  "パール",
  "ホワイト",
  "ブラック",
  "シルバー",
  "グレー",
  "レッド",
  "ブルー",
  "ネイビー",
  "ブラウン",
  "イエロー",
];

export const SORT_OPTIONS = [
  { id: "recommended", label: "おすすめ順" },
  { id: "price_asc", label: "価格が安い順" },
  { id: "price_desc", label: "価格が高い順" },
  { id: "year_desc", label: "年式が新しい順" },
  { id: "mileage_asc", label: "走行距離が少ない順" },
  { id: "updated_desc", label: "新着順" },
] as const;

export type SortId = (typeof SORT_OPTIONS)[number]["id"];
