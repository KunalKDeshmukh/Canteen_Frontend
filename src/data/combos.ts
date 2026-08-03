import { getVendorById } from "@/data/vendors";

export type Combo = {
  id: string;
  vendorId: string;
  name: string;
  itemIds: string[];
  comboPrice: number;
  image: string;
  tag?: string;
  
};

export const combos: Combo[] = [
  {
    id: "combo-breakfast-special",
    vendorId: "south-central",
    name: "Breakfast Combo",
    itemIds: ["sc-2", "sc-5"],
    comboPrice: 55,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Masala_dosa_01.jpg?width=800",
    tag: "Save ₹10",
  },
  {
    id: "combo-snack-attack",
    vendorId: "snack-shack",
    name: "Snack Attack Combo",
    itemIds: ["ss-1", "ss-6"],
    comboPrice: 55,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Vada_Pav.jpg?width=800",
    tag: "Save ₹10",
  },
  {
    id: "combo-thali-deal",
    vendorId: "spice-junction",
    name: "Paneer Thali Deal",
    itemIds: ["sj-5", "sj-2"],
    comboPrice: 135,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Paneer_Butter_Masala.jpg?width=800",
    tag: "Save ₹20",
  },
  {
    id: "combo-chai-snack",
    vendorId: "chai-point",
    name: "Chai & Rusk Combo",
    itemIds: ["cp-1", "cp-6"],
    comboPrice: 20,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Masala_Chai.JPG?width=800",
    tag: "Save ₹5",
  },
];

export function getComboDetails(combo: Combo) {
  const vendor = getVendorById(combo.vendorId);
  const items = combo.itemIds
    .map((id) => vendor?.items.find((i) => i.id === id))
    .filter((i): i is NonNullable<typeof i> => !!i);
  const originalPrice = items.reduce((sum, i) => sum + i.price, 0);
  return { vendor, items, originalPrice };
}

// Deterministic "Today's Specials" — rotates daily based on the date, pulling
// bestseller dishes so the picks change day to day without needing a backend.
export function getTodaysSpecials(allItems: ReturnType<typeof import("@/data/vendors").getAllItems>) {
  const bestsellers = allItems.filter((i) => i.bestseller);
  const dayIndex = new Date().getDate();
  const rotated = [...bestsellers.slice(dayIndex % bestsellers.length), ...bestsellers.slice(0, dayIndex % bestsellers.length)];
  return rotated.slice(0, 4);
}
