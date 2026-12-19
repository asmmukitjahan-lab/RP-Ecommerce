"use client";
import useAsync from "@/hooks/useAsync";
import { getProducts } from "@/services/productService";
import { useWishlist } from "@/context/WishlistContext";
import ProductGrid from "@/components/ProductGrid";
export default function Wishlist() {
  const { data, loading, error } = useAsync(getProducts),
    { ids } = useWishlist();
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-5 font-serif text-3xl text-white">Wishlist</h1>
      <ProductGrid
        items={data?.filter((p) => ids.includes(p.id))}
        loading={loading}
        error={error}
      />
    </div>
  );
}
