import type {
  Car,
  BodyType,
  Mission,
  Fuel,
  Drive,
  Store,
  CarImage,
} from "./types";

/**
 * デモ用モックインベントリ。
 * 実案件では在庫管理システムのREST APIから同期し、
 * PostgreSQL(Prisma)へキャッシュしたデータをここに置き換える。
 */

const IMAGE_POOL = [
  "1503376780353-7e6692767b70",
  "1552519507-da3b142c6e3d",
  "1555215695-3004980ad54e",
  "1494976388531-d1058494cdd8",
  "1583121274602-3e2820c69888",
  "1541899481282-d53bffe3c35d",
  "1533473359331-0135ef1b58bf",
  "1580273916550-e323be2ae537",
  "1605559424843-9e4c228bf1c2",
  "1606664515524-ed2f786a0bd6",
  "1493238792000-8113da705763",
  "1502877338535-766e1452684a",
];

function img(seed: number): string {
  const id = IMAGE_POOL[seed % IMAGE_POOL.length];
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=70`;
}

const IMAGE_LABELS = ["正面", "斜め前", "側面", "リア", "インテリア", "メーター"];

function makeImages(seed: number): CarImage[] {
  return IMAGE_LABELS.map((label, i) => ({
    id: `${seed}-${i}`,
    url: img(seed + i),
    label,
    sort: i,
  }));
}

export const STORES: Store[] = [
  { name: "CarFront 世田谷本店", area: "東京都", address: "東京都世田谷区桜新町1-2-3", tel: "03-1234-5678", lat: 35.628, lng: 139.646 },
  { name: "CarFront 横浜港北店", area: "神奈川県", address: "神奈川県横浜市港北区新横浜4-5-6", tel: "045-234-5678", lat: 35.509, lng: 139.617 },
  { name: "CarFront 大宮店", area: "埼玉県", address: "埼玉県さいたま市大宮区桜木町7-8-9", tel: "048-345-6789", lat: 35.906, lng: 139.623 },
  { name: "CarFront 名古屋守山店", area: "愛知県", address: "愛知県名古屋市守山区小幡2-1-1", tel: "052-456-7890", lat: 35.206, lng: 136.975 },
  { name: "CarFront 大阪吹田店", area: "大阪府", address: "大阪府吹田市江坂町1-3-5", tel: "06-6567-8901", lat: 34.760, lng: 135.494 },
];

const EQUIPMENT_POOL = [
  "衝突被害軽減ブレーキ",
  "アダプティブクルーズコントロール",
  "レーンキープアシスト",
  "純正ナビ(フルセグ)",
  "バックカメラ",
  "全方位カメラ",
  "ETC2.0",
  "ドライブレコーダー",
  "LEDヘッドライト",
  "両側パワースライドドア",
  "パワーバックドア",
  "スマートキー",
  "シートヒーター",
  "本革シート",
  "サンルーフ",
  "アルミホイール",
  "Apple CarPlay/Android Auto",
  "デジタルインナーミラー",
];

function pickEquipment(seed: number, count: number): string[] {
  const out: string[] = [];
  for (let i = 0; i < count; i++) {
    out.push(EQUIPMENT_POOL[(seed * 7 + i * 5) % EQUIPMENT_POOL.length]);
  }
  return Array.from(new Set(out));
}

interface Template {
  maker: string;
  model: string;
  bodyType: BodyType;
  grades: string[];
  base: number; // 車両本体の基準価格(円)
  fuel: Fuel;
  mission: Mission;
  drive: Drive;
  disp: number;
  doors: number;
  seats: number;
  economy: number;
  useCases: string[];
  colors: string[];
}

const TEMPLATES: Template[] = [
  { maker: "トヨタ", model: "プリウス", bodyType: "セダン・その他", grades: ["S", "A", "Aツーリング", "Z"], base: 1480000, fuel: "ハイブリッド", mission: "CVT", drive: "FF", disp: 1800, doors: 5, seats: 5, economy: 30.8, useCases: ["commute", "kodawari"], colors: ["パール", "ブラック", "シルバー", "レッド"] },
  { maker: "トヨタ", model: "アクア", bodyType: "コンパクトカー", grades: ["X", "G", "Z"], base: 980000, fuel: "ハイブリッド", mission: "CVT", drive: "FF", disp: 1500, doors: 5, seats: 5, economy: 33.6, useCases: ["commute", "joshi"], colors: ["ホワイト", "ブルー", "イエロー", "ブラック"] },
  { maker: "トヨタ", model: "ヴォクシー", bodyType: "ミニバン", grades: ["S-G", "S-Z"], base: 2680000, fuel: "ハイブリッド", mission: "CVT", drive: "FF", disp: 1800, doors: 5, seats: 7, economy: 23.0, useCases: ["family", "kodawari"], colors: ["パール", "ブラック", "グレー"] },
  { maker: "トヨタ", model: "ルーミー", bodyType: "コンパクトカー", grades: ["X", "G", "カスタムG"], base: 1180000, fuel: "ガソリン", mission: "CVT", drive: "FF", disp: 1000, doors: 5, seats: 5, economy: 18.4, useCases: ["family", "commute"], colors: ["ホワイト", "ブラック", "ブラウン"] },
  { maker: "トヨタ", model: "ライズ", bodyType: "SUV", grades: ["X", "G", "Z"], base: 1580000, fuel: "ガソリン", mission: "CVT", drive: "4WD", disp: 1000, doors: 5, seats: 5, economy: 18.6, useCases: ["active", "commute"], colors: ["レッド", "ホワイト", "ブラック"] },
  { maker: "トヨタ", model: "アルファード", bodyType: "ミニバン", grades: ["Z", "エグゼクティブラウンジ"], base: 4980000, fuel: "ハイブリッド", mission: "CVT", drive: "FF", disp: 2500, doors: 5, seats: 7, economy: 16.5, useCases: ["family", "kodawari"], colors: ["パール", "ブラック"] },
  { maker: "ホンダ", model: "フィット", bodyType: "コンパクトカー", grades: ["BASIC", "HOME", "CROSSTAR"], base: 1180000, fuel: "ハイブリッド", mission: "CVT", drive: "FF", disp: 1500, doors: 5, seats: 5, economy: 30.2, useCases: ["commute", "joshi"], colors: ["イエロー", "ホワイト", "ネイビー"] },
  { maker: "ホンダ", model: "ヴェゼル", bodyType: "SUV", grades: ["G", "Z", "PLaY"], base: 1980000, fuel: "ハイブリッド", mission: "CVT", drive: "4WD", disp: 1500, doors: 5, seats: 5, economy: 25.0, useCases: ["active", "kodawari"], colors: ["ホワイト", "ブラック", "グレー"] },
  { maker: "ホンダ", model: "フリード", bodyType: "ミニバン", grades: ["G", "CROSSTAR", "AIR"], base: 1780000, fuel: "ハイブリッド", mission: "CVT", drive: "FF", disp: 1500, doors: 5, seats: 6, economy: 25.6, useCases: ["family", "commute"], colors: ["ホワイト", "ブラック", "ブルー"] },
  { maker: "ホンダ", model: "N-BOX", bodyType: "軽自動車", grades: ["G", "カスタム", "カスタムターボ"], base: 980000, fuel: "ガソリン", mission: "CVT", drive: "FF", disp: 660, doors: 5, seats: 4, economy: 21.2, useCases: ["family", "kawaii"], colors: ["ホワイト", "ブラック", "ベージュ"] },
  { maker: "ホンダ", model: "ステップワゴン", bodyType: "ミニバン", grades: ["AIR", "SPADA"], base: 2680000, fuel: "ハイブリッド", mission: "CVT", drive: "FF", disp: 1500, doors: 5, seats: 7, economy: 20.0, useCases: ["family"], colors: ["ホワイト", "ブラック"] },
  { maker: "日産", model: "ノート", bodyType: "コンパクトカー", grades: ["S", "X", "AUTECH"], base: 1280000, fuel: "ハイブリッド", mission: "CVT", drive: "FF", disp: 1200, doors: 5, seats: 5, economy: 28.4, useCases: ["commute", "joshi"], colors: ["ホワイト", "ブラック", "レッド"] },
  { maker: "日産", model: "セレナ", bodyType: "ミニバン", grades: ["X", "ハイウェイスターV", "e-POWER"], base: 2380000, fuel: "ハイブリッド", mission: "CVT", drive: "FF", disp: 1400, doors: 5, seats: 8, economy: 20.6, useCases: ["family", "kodawari"], colors: ["パール", "ブラック", "グレー"] },
  { maker: "日産", model: "エクストレイル", bodyType: "SUV", grades: ["S", "X", "G"], base: 2980000, fuel: "ハイブリッド", mission: "CVT", drive: "4WD", disp: 1500, doors: 5, seats: 5, economy: 19.7, useCases: ["active", "kodawari"], colors: ["ホワイト", "ブラック", "ブラウン"] },
  { maker: "日産", model: "デイズ", bodyType: "軽自動車", grades: ["S", "X", "ハイウェイスター"], base: 880000, fuel: "ガソリン", mission: "CVT", drive: "FF", disp: 660, doors: 5, seats: 4, economy: 23.3, useCases: ["commute", "kawaii"], colors: ["ホワイト", "ピンク", "ブルー"] },
  { maker: "マツダ", model: "CX-5", bodyType: "SUV", grades: ["20S", "25S", "XD"], base: 2280000, fuel: "軽油", mission: "AT", drive: "4WD", disp: 2200, doors: 5, seats: 5, economy: 19.4, useCases: ["active", "kodawari"], colors: ["レッド", "ホワイト", "グレー"] },
  { maker: "マツダ", model: "ロードスター", bodyType: "スポーツタイプ", grades: ["S", "S Special", "RS"], base: 2180000, fuel: "ガソリン", mission: "MT", drive: "FR", disp: 1500, doors: 2, seats: 2, economy: 16.8, useCases: ["kodawari"], colors: ["レッド", "ホワイト", "ブルー"] },
  { maker: "マツダ", model: "MAZDA2", bodyType: "コンパクトカー", grades: ["15S", "15S PROACTIVE"], base: 1180000, fuel: "ガソリン", mission: "AT", drive: "FF", disp: 1500, doors: 5, seats: 5, economy: 20.3, useCases: ["commute", "joshi"], colors: ["レッド", "ホワイト", "グレー"] },
  { maker: "スバル", model: "フォレスター", bodyType: "SUV", grades: ["Touring", "X-Break", "Sport"], base: 2380000, fuel: "ガソリン", mission: "CVT", drive: "4WD", disp: 1800, doors: 5, seats: 5, economy: 13.6, useCases: ["active", "kodawari"], colors: ["グリーン", "ホワイト", "グレー"] },
  { maker: "スバル", model: "インプレッサ", bodyType: "セダン・その他", grades: ["ST", "ST-G"], base: 1680000, fuel: "ハイブリッド", mission: "CVT", drive: "4WD", disp: 2000, doors: 5, seats: 5, economy: 16.0, useCases: ["commute", "kodawari"], colors: ["ブルー", "ホワイト", "グレー"] },
  { maker: "スズキ", model: "ハスラー", bodyType: "軽自動車", grades: ["G", "ハイブリッドX", "Jスタイル"], base: 1080000, fuel: "ハイブリッド", mission: "CVT", drive: "4WD", disp: 660, doors: 5, seats: 4, economy: 25.0, useCases: ["active", "kawaii", "joshi"], colors: ["イエロー", "オレンジ", "ホワイト"] },
  { maker: "スズキ", model: "スペーシア", bodyType: "軽自動車", grades: ["HYBRID G", "カスタム"], base: 1080000, fuel: "ハイブリッド", mission: "CVT", drive: "FF", disp: 660, doors: 5, seats: 4, economy: 25.1, useCases: ["family", "kawaii"], colors: ["ホワイト", "ブラウン", "ブルー"] },
  { maker: "スズキ", model: "ジムニー", bodyType: "SUV", grades: ["XG", "XC", "XL"], base: 1580000, fuel: "ガソリン", mission: "AT", drive: "4WD", disp: 660, doors: 3, seats: 4, economy: 14.3, useCases: ["active", "kodawari"], colors: ["グリーン", "シルバー", "ブラック"] },
  { maker: "ダイハツ", model: "タント", bodyType: "軽自動車", grades: ["X", "カスタムRS"], base: 980000, fuel: "ガソリン", mission: "CVT", drive: "FF", disp: 660, doors: 5, seats: 4, economy: 22.7, useCases: ["family", "kawaii"], colors: ["ホワイト", "ブラック", "ピンク"] },
  { maker: "ダイハツ", model: "ロッキー", bodyType: "SUV", grades: ["X", "Premium G"], base: 1480000, fuel: "ハイブリッド", mission: "CVT", drive: "FF", disp: 1200, doors: 5, seats: 5, economy: 28.0, useCases: ["active", "commute"], colors: ["レッド", "ホワイト", "グレー"] },
  { maker: "三菱", model: "デリカD:5", bodyType: "ミニバン", grades: ["G", "P", "URBAN GEAR"], base: 3180000, fuel: "軽油", mission: "AT", drive: "4WD", disp: 2200, doors: 5, seats: 8, economy: 12.6, useCases: ["family", "active", "kodawari"], colors: ["ホワイト", "ブラック", "グレー"] },
  { maker: "レクサス", model: "NX", bodyType: "SUV", grades: ["NX250", "NX350h", "NX450h+"], base: 4980000, fuel: "ハイブリッド", mission: "CVT", drive: "4WD", disp: 2500, doors: 5, seats: 5, economy: 22.2, useCases: ["kodawari"], colors: ["パール", "ブラック", "レッド"] },
  { maker: "BMW", model: "3シリーズ", bodyType: "セダン・その他", grades: ["320i", "320d", "M Sport"], base: 3980000, fuel: "軽油", mission: "AT", drive: "FR", disp: 2000, doors: 5, seats: 5, economy: 17.4, useCases: ["kodawari"], colors: ["ブラック", "ホワイト", "ブルー"] },
];

const CURRENT_YEAR = 2026;

function buildCars(): Car[] {
  const cars: Car[] = [];
  let n = 0;
  for (const t of TEMPLATES) {
    const variants = 2 + (TEMPLATES.indexOf(t) % 2); // 2〜3台
    for (let v = 0; v < variants; v++) {
      n += 1;
      const seed = n;
      const grade = t.grades[(seed + v) % t.grades.length];
      const yearOffset = (seed * 3 + v) % 8; // 0〜7年落ち
      const year = CURRENT_YEAR - yearOffset;
      const mileage = 4000 + ((seed * 7919 + v * 3301) % 95) * 1000; // 4千〜約10万km
      const color = t.colors[(seed + v) % t.colors.length];
      // 年式・走行距離で価格を減衰
      const depreciation = 1 - Math.min(0.55, yearOffset * 0.06 + (mileage / 100000) * 0.15);
      const bodyPrice = Math.round((t.base * depreciation) / 10000) * 10000;
      const price = bodyPrice + 150000 + ((seed % 5) * 20000); // 諸費用込み総額目安
      const store = STORES[(seed + v) % STORES.length];
      const mission: Mission = t.mission;
      const drive: Drive = v % 3 === 2 && t.drive !== "FR" ? "4WD" : t.drive;
      const repairHistory = seed % 11 === 0;
      const inspectionYear = year + 2 + (seed % 2);
      const inspection = `${inspectionYear}年${((seed % 12) + 1)}月`;
      const stockRoll = (seed + v) % 9;
      const stockStatus = stockRoll === 0 ? "商談中" : stockRoll === 1 ? "入庫予定" : "在庫あり";
      const equipCount = 6 + (seed % 5);

      cars.push({
        id: `C${String(1000 + n)}`,
        maker: t.maker,
        model: t.model,
        grade,
        price,
        bodyPrice,
        year,
        mileage,
        bodyType: t.bodyType,
        mission,
        fuel: t.fuel,
        drive,
        color,
        displacement: t.disp,
        doors: t.doors,
        seats: t.seats,
        fuelEconomy: t.economy,
        inspection,
        repairHistory,
        warranty: "1年間走行無制限保証付き",
        stockStatus,
        useCases: t.useCases,
        equipment: pickEquipment(seed, equipCount),
        description: `${t.maker} ${t.model} ${grade}。${year}年式・走行${(mileage / 10000).toFixed(1)}万km。禁煙車／ワンオーナー多数。${t.fuel}エンジンで${t.economy}km/Lの低燃費。安心の${"1年間走行無制限保証"}付きで、全車第三者機関による品質評価済みです。`,
        store,
        images: makeImages(seed),
        isNew: yearOffset <= 1,
        isSalePrice: seed % 6 === 0,
        updatedAt: `2026-07-${String(((seed % 14) + 1)).padStart(2, "0")}`,
      });
    }
  }
  return cars;
}

export const CARS: Car[] = buildCars();

export const TOTAL_STOCK = 408; // 総在庫台数(非掲載含む・デモ表示用)

export function getCarById(id: string): Car | undefined {
  return CARS.find((c) => c.id === id);
}

export function getRelatedCars(car: Car, count = 4): Car[] {
  return CARS.filter(
    (c) => c.id !== car.id && (c.bodyType === car.bodyType || c.maker === car.maker),
  ).slice(0, count);
}
