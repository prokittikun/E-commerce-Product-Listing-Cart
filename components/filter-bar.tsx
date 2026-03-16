import type { ChangeEvent } from "react";

import { PRICE_RANGES } from "@/lib/constants";
import type { Filters, SortOption } from "@/lib/types";

type FilterBarProps = {
  categories: string[];
  filters: Filters;
  searchInput: string;
  onSearchInput: (value: string) => void;
  onCategoryChange: (value: Filters["category"]) => void;
  onPriceRangeChange: (value: Filters["priceRange"]) => void;
  onSortChange: (value: SortOption) => void;
};

export function FilterBar({
  categories,
  filters,
  searchInput,
  onSearchInput,
  onCategoryChange,
  onPriceRangeChange,
  onSortChange,
}: FilterBarProps) {
  const handleSearch = (event: ChangeEvent<HTMLInputElement>) => {
    onSearchInput(event.target.value);
  };

  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
        <label className="flex flex-col gap-1 text-sm font-medium text-zinc-700">
          Search
          <input
            value={searchInput}
            onChange={handleSearch}
            placeholder="Search products..."
            className="rounded-xl border border-zinc-300 px-3 py-2 text-sm outline-none ring-0 transition focus:border-zinc-900"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm font-medium text-zinc-700">
          Category
          <select
            value={filters.category}
            onChange={(event) => onCategoryChange(event.target.value as Filters["category"])}
            className="rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-zinc-900"
          >
            <option value="all">All</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-sm font-medium text-zinc-700">
          Price Range
          <select
            value={filters.priceRange}
            onChange={(event) => onPriceRangeChange(event.target.value as Filters["priceRange"])}
            className="rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-zinc-900"
          >
            {PRICE_RANGES.map((range) => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-sm font-medium text-zinc-700">
          Sort
          <select
            value={filters.sort}
            onChange={(event) => onSortChange(event.target.value as SortOption)}
            className="rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-zinc-900"
          >
            <option value="relevance">Relevance</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name-asc">Name: A-Z</option>
          </select>
        </label>
      </div>
    </section>
  );
}
