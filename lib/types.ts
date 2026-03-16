export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
};

export type CartItem = Product & {
  quantity: number;
};

export type PriceRange = "all" | "under-50" | "50-200" | "over-200";

export type SortOption = "relevance" | "price-asc" | "price-desc" | "name-asc";

export type Filters = {
  search: string;
  category: string | "all";
  priceRange: PriceRange;
  sort: SortOption;
};

export type ToastState = {
  id: string;
  message: string;
};
