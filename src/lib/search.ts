import type { Car } from "@/data/types";
import { PRICE_RANGES } from "@/data/filters";
import type { SortId } from "@/data/filters";

export interface CarFilters {
  makers: string[];
  models: string[];
  bodyTypes: string[];
  priceRanges: string[];
  useCases: string[];
  missions: string[];
  fuels: string[];
  drives: string[];
  colors: string[];
  yearMin?: number;
  yearMax?: number;
  mileageMax?: number;
  noRepair: boolean;
  q: string;
}

export const EMPTY_FILTERS: CarFilters = {
  makers: [],
  models: [],
  bodyTypes: [],
  priceRanges: [],
  useCases: [],
  missions: [],
  fuels: [],
  drives: [],
  colors: [],
  noRepair: false,
  q: "",
};

function split(v: string | null | undefined): string[] {
  return v ? v.split(",").map((s) => s.trim()).filter(Boolean) : [];
}

type ParamSource = URLSearchParams | Record<string, string | string[] | undefined>;

function get(sp: ParamSource, key: string): string | undefined {
  if (sp instanceof URLSearchParams) return sp.get(key) ?? undefined;
  const v = sp[key];
  return Array.isArray(v) ? v[0] : v;
}

export function parseFilters(sp: ParamSource): CarFilters {
  const num = (v: string | undefined) => (v !== undefined && v !== "" ? Number(v) : undefined);
  return {
    makers: split(get(sp, "maker")),
    models: split(get(sp, "model")),
    bodyTypes: split(get(sp, "bodyType")),
    priceRanges: split(get(sp, "price")),
    useCases: split(get(sp, "useCase")),
    missions: split(get(sp, "mission")),
    fuels: split(get(sp, "fuel")),
    drives: split(get(sp, "drive")),
    colors: split(get(sp, "color")),
    yearMin: num(get(sp, "yearMin")),
    yearMax: num(get(sp, "yearMax")),
    mileageMax: num(get(sp, "mileageMax")),
    noRepair: get(sp, "noRepair") === "1",
    q: get(sp, "q") ?? "",
  };
}

function matchesPrice(car: Car, rangeIds: string[]): boolean {
  if (rangeIds.length === 0) return true;
  return rangeIds.some((id) => {
    const r = PRICE_RANGES.find((x) => x.id === id);
    if (!r) return false;
    if (r.min !== undefined && car.price < r.min) return false;
    if (r.max !== undefined && car.price > r.max) return false;
    return true;
  });
}

export function applyFilters(cars: Car[], f: CarFilters): Car[] {
  const q = f.q.trim().toLowerCase();
  return cars.filter((car) => {
    if (f.makers.length && !f.makers.includes(car.maker)) return false;
    if (f.models.length && !f.models.includes(car.model)) return false;
    if (f.bodyTypes.length && !f.bodyTypes.includes(car.bodyType)) return false;
    if (f.missions.length && !f.missions.includes(car.mission)) return false;
    if (f.fuels.length && !f.fuels.includes(car.fuel)) return false;
    if (f.drives.length && !f.drives.includes(car.drive)) return false;
    if (f.colors.length && !f.colors.includes(car.color)) return false;
    if (f.useCases.length && !f.useCases.some((u) => car.useCases.includes(u))) return false;
    if (!matchesPrice(car, f.priceRanges)) return false;
    if (f.yearMin !== undefined && car.year < f.yearMin) return false;
    if (f.yearMax !== undefined && car.year > f.yearMax) return false;
    if (f.mileageMax !== undefined && car.mileage > f.mileageMax) return false;
    if (f.noRepair && car.repairHistory) return false;
    if (q) {
      const hay = `${car.maker} ${car.model} ${car.grade} ${car.bodyType} ${car.description}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function sortCars(cars: Car[], sort: SortId): Car[] {
  const arr = [...cars];
  switch (sort) {
    case "price_asc":
      return arr.sort((a, b) => a.price - b.price);
    case "price_desc":
      return arr.sort((a, b) => b.price - a.price);
    case "year_desc":
      return arr.sort((a, b) => b.year - a.year || a.mileage - b.mileage);
    case "mileage_asc":
      return arr.sort((a, b) => a.mileage - b.mileage);
    case "updated_desc":
      return arr.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    case "recommended":
    default:
      return arr.sort(
        (a, b) =>
          Number(b.isSalePrice) - Number(a.isSalePrice) ||
          Number(b.isNew) - Number(a.isNew) ||
          b.year - a.year,
      );
  }
}

export function countActiveFilters(f: CarFilters): number {
  return (
    f.makers.length +
    f.models.length +
    f.bodyTypes.length +
    f.priceRanges.length +
    f.useCases.length +
    f.missions.length +
    f.fuels.length +
    f.drives.length +
    f.colors.length +
    (f.yearMin !== undefined ? 1 : 0) +
    (f.yearMax !== undefined ? 1 : 0) +
    (f.mileageMax !== undefined ? 1 : 0) +
    (f.noRepair ? 1 : 0) +
    (f.q ? 1 : 0)
  );
}
