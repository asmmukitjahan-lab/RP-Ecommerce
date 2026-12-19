"use client";
import Link from "next/link";
import { Heart, Plus, Star } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { formatPrice } from "@/utils/formatPrice";
export default function ProductCard({ p }) {
  const { add } = useCart(),
    { has, toggle } = useWishlist();
  const off = p.discountPrice
    ? Math.round(100 - (p.discountPrice / p.price) * 100)
    : 0;
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.03] shadow-[0_18px_55px_rgba(0,0,0,.16)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-gold/30 hover:shadow-[0_22px_65px_rgba(212,175,55,.09)]">
      {off > 0 && (
        <span className="absolute left-2 top-2 z-10 rounded-full bg-gold px-2 py-0.5 text-xs font-bold text-navy-900">
          -{off}%
        </span>
      )}
      <button
        aria-label="Toggle wishlist"
        onClick={() => toggle(p.id)}
        className="absolute right-2 top-2 z-10 grid h-10 w-10 place-items-center rounded-full bg-navy-900/70"
      >
        <Heart
          size={18}
          className={has(p.id) ? "fill-gold text-gold" : "text-white"}
        />
      </button>
      <Link href={`/product/${p.id}`} className="relative overflow-hidden">
        <img
          src={p.images[0]}
          alt={p.name}
          loading="lazy"
          className="aspect-square w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-navy-950/50 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
      </Link>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <Link
          href={`/product/${p.id}`}
          className="line-clamp-2 text-sm font-medium text-white sm:text-base"
        >
          {p.name}
        </Link>
        <p className="flex items-center gap-1 text-xs text-gray-400">
          <Star size={12} className="fill-gold text-gold" />
          {p.rating} ({p.reviewCount})
        </p>
        <p className="mt-auto">
          <span className="font-semibold text-gold">
            {formatPrice(p.discountPrice ?? p.price)}
          </span>
          {p.discountPrice && (
            <s className="ml-2 text-xs text-gray-500">{formatPrice(p.price)}</s>
          )}
        </p>
        <button
          disabled={!p.inStock}
          onClick={() => add(p)}
          className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-gold py-2 text-sm font-semibold text-navy-900 shadow-[0_8px_26px_rgba(212,175,55,.16)] transition hover:bg-[#f1d27a] disabled:bg-gray-600 disabled:text-gray-300 disabled:shadow-none"
        >
          {p.inStock ? (
            <>
              <Plus size={17} />
              Add to cart
            </>
          ) : (
            "Out of stock"
          )}
        </button>
      </div>
    </article>
  );
}
