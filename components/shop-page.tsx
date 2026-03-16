"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { CartDrawer } from "@/components/cart-drawer";
import { FilterBar } from "@/components/filter-bar";
import { ProductCard } from "@/components/product-card";
import { SkeletonCard } from "@/components/skeleton-card";
import { Toast } from "@/components/toast";
import { useProducts } from "@/hooks/use-products";
import { flattenObject } from "@/lib/flatten";
import type { CartItem, Filters, PriceRange, Product, SortOption, ToastState } from "@/lib/types";

const CART_STORAGE_KEY = "blttech-cart";

function isPriceInRange(price: number, range: PriceRange): boolean {
  if (range === "under-50") return price < 50;
  if (range === "50-200") return price >= 50 && price <= 200;
  if (range === "over-200") return price > 200;
  return true;
}

function normalizeSort(value: string | null): SortOption {
  if (value === "price-asc" || value === "price-desc" || value === "name-asc") {
    return value;
  }
  return "relevance";
}

function normalizePriceRange(value: string | null): PriceRange {
  if (value === "under-50" || value === "50-200" || value === "over-200") {
    return value;
  }
  return "all";
}

export function ShopPage() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { products, categories, isLoading, error } = useProducts();

  const initialSearch = searchParams.get("search") ?? "";
  const initialCategory = searchParams.get("category") ?? "all";
  const initialPriceRange = normalizePriceRange(searchParams.get("price"));
  const initialSort = normalizeSort(searchParams.get("sort"));

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartReady, setIsCartReady] = useState(false);
  const [cartPulse, setCartPulse] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const [searchInput, setSearchInput] = useState(initialSearch);
  const [filters, setFilters] = useState<Filters>({
    search: initialSearch,
    category: initialCategory,
    priceRange: initialPriceRange,
    sort: initialSort,
  });

  useEffect(() => {
    try {
      const rawCart = localStorage.getItem(CART_STORAGE_KEY);
      if (rawCart) {
        const parsed = JSON.parse(rawCart) as CartItem[];
        if (Array.isArray(parsed)) {
          setCartItems(parsed);
        }
      }
    } catch {
      setCartItems([]);
    } finally {
      setIsCartReady(true);
    }
  }, []);

  useEffect(() => {
    if (!isCartReady) {
      return;
    }

    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems, isCartReady]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setFilters((prev) => ({ ...prev, search: searchInput }));
    }, 250);

    return () => window.clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    const params = new URLSearchParams();

    if (filters.search) params.set("search", filters.search);
    if (filters.category !== "all") params.set("category", filters.category);
    if (filters.priceRange !== "all") params.set("price", filters.priceRange);
    if (filters.sort !== "relevance") params.set("sort", filters.sort);

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }, [filters, pathname, router]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 1800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!cartPulse) return;
    const timer = window.setTimeout(() => setCartPulse(false), 450);
    return () => window.clearTimeout(timer);
  }, [cartPulse]);

  const filteredProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(filters.search.toLowerCase().trim());
      const matchesCategory = filters.category === "all" || product.category === filters.category;
      const matchesPrice = isPriceInRange(product.price, filters.priceRange);

      return matchesSearch && matchesCategory && matchesPrice;
    });

    if (filters.sort === "price-asc") {
      return [...filtered].sort((a, b) => a.price - b.price);
    }

    if (filters.sort === "price-desc") {
      return [...filtered].sort((a, b) => b.price - a.price);
    }

    if (filters.sort === "name-asc") {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    }

    return filtered;
  }, [products, filters]);

  const cartItemCount = useMemo(
    () => cartItems.reduce((total, item) => total + item.quantity, 0),
    [cartItems],
  );

  const cartTotalPrice = useMemo(
    () => cartItems.reduce((total, item) => total + item.price * item.quantity, 0),
    [cartItems],
  );

  const addToCart = (product: Product) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.id === product.id);

      if (existing) {
        return prevItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }

      return [...prevItems, { ...product, quantity: 1 }];
    });

    setCartPulse(true);
    setToast({ id: crypto.randomUUID(), message: `${product.name} added to cart` });
  };

  const incrementItem = (productId: string) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  const decrementItem = (productId: string) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) =>
          item.id === productId ? { ...item, quantity: Math.max(0, item.quantity - 1) } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeItem = (productId: string) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
  };

  const exportCart = () => {
    const exportPayload = {
      items: cartItems,
      filters: {
        category: filters.category,
        priceRange: filters.priceRange,
        search: filters.search,
      },
      metadata: {
        timestamp: new Date().toISOString(),
      },
    };

    const flattened = flattenObject(exportPayload);
    const blob = new Blob([JSON.stringify(flattened, null, 2)], {
      type: "application/json;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `cart-export-${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    setToast({ id: crypto.randomUUID(), message: "Cart export downloaded" });
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <h1 className="text-xl font-bold sm:text-2xl">Product Catalog</h1>
            <p className="text-xs text-zinc-500 sm:text-sm">Browse, filter, and manage your cart.</p>
          </div>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="relative rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700"
          >
            Cart ({cartItemCount})
            {cartPulse ? (
              <span className="absolute -top-1 -right-1 inline-flex h-3 w-3 animate-ping rounded-full bg-emerald-400" />
            ) : null}
          </button>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <FilterBar
          categories={categories}
          filters={filters}
          searchInput={searchInput}
          onSearchInput={setSearchInput}
          onCategoryChange={(value) => setFilters((prev) => ({ ...prev, category: value }))}
          onPriceRangeChange={(value) => setFilters((prev) => ({ ...prev, priceRange: value }))}
          onSortChange={(value) => setFilters((prev) => ({ ...prev, sort: value }))}
        />

        <section className="mt-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Products</h2>
            {!isLoading ? (
              <p className="text-sm text-zinc-500">{filteredProducts.length} results</p>
            ) : null}
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, index) => (
                <SkeletonCard key={index} />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-8 text-center text-rose-700">
              Failed to load products: {error}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-8 text-center text-zinc-500">
              No products match your current filters.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
              ))}
            </div>
          )}
        </section>
      </main>

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        totalPrice={cartTotalPrice}
        onClose={() => setIsCartOpen(false)}
        onIncrement={incrementItem}
        onDecrement={decrementItem}
        onRemove={removeItem}
        onExportCart={exportCart}
      />

      <Toast toast={toast} />
    </div>
  );
}
