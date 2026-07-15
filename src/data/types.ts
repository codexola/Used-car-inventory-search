export type BodyType =
  | "軽自動車"
  | "コンパクトカー"
  | "ミニバン"
  | "SUV"
  | "セダン・その他"
  | "スポーツタイプ";

export type Mission = "AT" | "CVT" | "MT";
export type Fuel = "ガソリン" | "ハイブリッド" | "軽油" | "EV";
export type Drive = "FF" | "FR" | "4WD";
export type StockStatus = "在庫あり" | "商談中" | "入庫予定";

export interface CarImage {
  id: string;
  url: string;
  /** 角度・箇所ラベル (正面 / 側面 / 内装 など) */
  label: string;
  sort: number;
}

export interface Store {
  name: string;
  area: string;
  address: string;
  tel: string;
  /** 地図表示用 (デモ用ダミー座標) */
  lat: number;
  lng: number;
}

export interface Car {
  id: string;
  maker: string;
  model: string;
  grade: string;
  price: number; // 支払総額目安(円)
  bodyPrice: number; // 車両本体価格(円)
  year: number;
  mileage: number; // km
  bodyType: BodyType;
  mission: Mission;
  fuel: Fuel;
  drive: Drive;
  color: string;
  displacement: number; // 排気量(cc)
  doors: number;
  seats: number;
  fuelEconomy: number; // カタログ燃費 km/L
  inspection: string; // 車検 (例: "2027年10月")
  repairHistory: boolean; // 修復歴の有無
  warranty: string; // 保証
  stockStatus: StockStatus;
  useCases: string[]; // 用途タグ
  equipment: string[]; // 装備
  description: string;
  store: Store;
  images: CarImage[];
  isNew?: boolean; // 新着
  isSalePrice?: boolean; // 特選価格
  updatedAt: string;
}

export interface Maker {
  id: string;
  name: string;
  models: string[];
}

export interface PriceRange {
  id: string;
  label: string;
  min?: number;
  max?: number;
}

export interface BodyTypeOption {
  id: BodyType;
  label: BodyType;
  desc: string;
}

export interface UseCaseOption {
  id: string;
  label: string;
  desc: string;
}
