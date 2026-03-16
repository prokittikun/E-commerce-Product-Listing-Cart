import { Suspense } from "react";

import { ShopPage } from "@/components/shop-page";

export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-zinc-50" />}>
      <ShopPage />
    </Suspense>
  );
}
