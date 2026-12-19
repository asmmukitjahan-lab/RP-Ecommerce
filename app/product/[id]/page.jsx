"use client";
import { useState } from "react";
import { Heart, Star } from "lucide-react";
import useAsync from "@/hooks/useAsync";
import {
  getProductById,
  getProductsByCategory,
} from "@/services/productService";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { formatPrice } from "@/utils/formatPrice";
import ProductGrid from "@/components/ProductGrid";
export default function ProductPage({ params }) {
  const {
    data: p,
    loading,
    error,
  } = useAsync(() => getProductById(params.id), [params.id]);
  const rel = useAsync(
    () => (p ? getProductsByCategory(p.category) : Promise.resolve([])),
    [p?.category],
  );
  const [img, setImg] = useState(0),
    [qty, setQty] = useState(1),
    [color, setColor] = useState(0);
  const { add } = useCart(),
    { has, toggle } = useWishlist();
  if (error)
    return (
      <p role="alert" className="p-10 text-center text-red-400">
        {error}
      </p>
    );
  if (loading || !p)
    return <div className="mx-auto h-96 max-w-7xl animate-pulse px-4" />;
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <img
            src={p.images[img]}
            alt={p.name}
            className="aspect-square w-full rounded-2xl object-cover"
          />
          <div className="mt-3 flex gap-2">
            {p.images.map((s, i) => (
              <button
                key={s}
                aria-label={`Image ${i + 1}`}
                onClick={() => setImg(i)}
                className={`h-16 w-16 overflow-hidden rounded-lg border-2 ${i === img ? "border-gold" : "border-transparent"}`}
              >
                <img src={s} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <h1 className="font-serif text-3xl text-white">{p.name}</h1>
          <p className="flex items-center gap-1 text-sm text-gray-400">
            <Star size={14} className="fill-gold text-gold" />
            {p.rating} ({p.reviewCount} reviews) by {p.brand}
          </p>
          <p className="text-2xl font-semibold text-gold">
            {formatPrice(p.discountPrice ?? p.price)}
            {p.discountPrice && (
              <s className="ml-3 text-base text-gray-500">
                {formatPrice(p.price)}
              </s>
            )}
          </p>
          <p className="text-gray-300">{p.description}</p>
          <div className="flex flex-wrap gap-2">
            {p.colors.map((c, i) => (
              <button
                key={c}
                onClick={() => setColor(i)}
                className={`min-h-11 rounded-full border px-4 text-sm ${i === color ? "border-gold text-gold" : "border-white/20"}`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center rounded-xl border border-white/20">
              <button
                aria-label="Decrease"
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="h-11 w-11"
              >
                -
              </button>
              <span className="w-8 text-center">{qty}</span>
              <button
                aria-label="Increase"
                onClick={() => setQty(qty + 1)}
                className="h-11 w-11"
              >
                +
              </button>
            </div>
            <button
              disabled={!p.inStock}
              onClick={() => add(p, qty)}
              className="h-11 flex-1 rounded-xl bg-gold font-semibold text-navy-900 disabled:bg-gray-600"
            >
              {p.inStock ? "Add to cart" : "Out of stock"}
            </button>
            <button
              aria-label="Toggle wishlist"
              onClick={() => toggle(p.id)}
              className="grid h-11 w-11 place-items-center rounded-xl border border-white/20"
            >
              <Heart className={has(p.id) ? "fill-gold text-gold" : ""} />
            </button>
          </div>
          <dl className="grid grid-cols-2 gap-2 text-sm">
            {Object.entries(p.specs).map(([k, v]) => (
              <div key={k}>
                <dt className="text-gray-500">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <h2 className="mb-3 mt-10 font-serif text-2xl text-white">Reviews</h2>
      {p.reviews.map((r) => (
        <p key={r.user} className="mb-2 text-sm">
          <b>{r.user}</b> ({r.rating}/5) {r.text}
        </p>
      ))}
      <h2 className="mb-3 mt-10 font-serif text-2xl text-white">
        Related products
      </h2>
      <ProductGrid
        items={rel.data?.filter((x) => x.id !== p.id).slice(0, 4)}
        loading={rel.loading}
      />
    </div>
  );
}
