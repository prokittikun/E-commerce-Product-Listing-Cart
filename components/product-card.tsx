import Image from "next/image";
import { useState } from "react";

import type { Product } from "@/lib/types";

type ProductCardProps = {
  product: Product;
  onAddToCart: (product: Product) => void;
};

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [imageSrc, setImageSrc] = useState(product.image);

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-44 overflow-hidden rounded-xl bg-zinc-100">
        <Image
          src={imageSrc}
          alt={product.name}
          fill
          unoptimized
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-contain p-4 transition-transform duration-200 group-hover:scale-105"
          onError={() => setImageSrc("https://via.placeholder.com/600x600?text=No+Image")}
        />
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <h3 className="line-clamp-2 text-base font-semibold text-zinc-900">
          {product.name}
        </h3>
        <p className="mt-1 text-sm text-zinc-500 capitalize">{product.category}</p>
        <p className="mt-3 text-lg font-bold text-zinc-900">${product.price.toFixed(2)}</p>

        <button
          type="button"
          onClick={() => onAddToCart(product)}
          className="mt-4 rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-700"
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}
