import type { PriceRange } from "@/lib/types";

export const PRICE_RANGES: Array<{ label: string; value: PriceRange }> = [
  { label: "All Prices", value: "all" },
  { label: "Under $50", value: "under-50" },
  { label: "$50 - $200", value: "50-200" },
  { label: "Over $200", value: "over-200" },
];
