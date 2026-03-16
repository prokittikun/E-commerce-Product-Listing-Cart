"use client";

import { useEffect, useState } from "react";

import type { Product } from "@/lib/types";

type ApiProduct = {
  id: number;
  title: string;
  price: number;
  category: string;
  image: string;
};

type UseProductsReturn = {
  products: Product[];
  categories: string[];
  isLoading: boolean;
  error: string | null;
};

const BASE_URL = "https://fakestoreapi.com";

export function useProducts(): UseProductsReturn {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      setIsLoading(true);
      setError(null);

      try {
        const [productsRes, categoriesRes] = await Promise.all([
          fetch(`${BASE_URL}/products`),
          fetch(`${BASE_URL}/products/categories`),
        ]);

        if (!productsRes.ok) {
          throw new Error(`Failed to fetch products (${productsRes.status})`);
        }

        if (!categoriesRes.ok) {
          throw new Error(`Failed to fetch categories (${categoriesRes.status})`);
        }

        const [productsData, categoriesData] = await Promise.all([
          productsRes.json() as Promise<ApiProduct[]>,
          categoriesRes.json() as Promise<string[]>,
        ]);

        const normalizedProducts: Product[] = productsData.map((item) => ({
          id: String(item.id),
          name: item.title,
          price: item.price,
          category: item.category,
          image: item.image,
        }));

        if (!cancelled) {
          setProducts(normalizedProducts);
          setCategories(categoriesData);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "An unexpected error occurred.");
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void fetchData();

    return () => {
      cancelled = true;
    };
  }, []);

  return { products, categories, isLoading, error };
}
