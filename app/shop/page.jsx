"use client";
import { useEffect, useMemo, useState } from "react";
import useAsync from "@/hooks/useAsync";
import { getProducts, getCategories } from "@/services/productService";
import ProductGrid from "@/components/ProductGrid";
import { Search, SlidersHorizontal, X } from "lucide-react";

import { useSearchParams } from "next/navigation";

export default function Shop() {
  const sp = useSearchParams();
  const cat = sp.get("cat"), q = sp.get("q"), sort = sp.get("sort"), flash = sp.get("flash");

  useEffect(() => {
    setSort(sort || "popular");
    setFlashOnly(flash === "true");
  }, [cat, q, sort, flash]);
}

const eff = (p) => p.discountPrice ?? p.price;
export default function Shop({ searchParams }) {
  const all = useAsync(getProducts),
    cats = useAsync(getCategories);
  const [cat, setCat] = useState("all"),
    [q, setQ] = useState(""),
    [max, setMax] = useState(600),
    [sort, setSort] = useState("popular"),
    [flashOnly, setFlashOnly] = useState(false);
  useEffect(() => {
    setCat(searchParams?.cat || "all");
    setQ(searchParams?.q || "");
    setSort(searchParams?.sort || "popular");
    setFlashOnly(searchParams?.flash === "true");
  }, [searchParams?.cat, searchParams?.q, searchParams?.sort, searchParams?.flash]);
  const items = useMemo(() => {
    const l = (all.data || []).filter(
      (p) =>
        (cat === "all" || p.category === cat) &&
        (!flashOnly || p.flash) &&
        eff(p) <= max &&
        (p.name + p.brand).toLowerCase().includes(q.toLowerCase()),
    );
    const s = {
      popular: (a, b) => b.sold - a.sold,
      newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
      low: (a, b) => eff(a) - eff(b),
      high: (a, b) => eff(b) - eff(a),
    }[sort];
    return l.sort(s);
  }, [all.data, cat, q, max, sort, flashOnly]);
  const f =
    "h-12 rounded-xl border border-white/10 bg-white/[0.05] px-3 text-sm text-white outline-none transition focus:border-gold/60";
  const clearFilters = () => {
    setCat("all");
    setQ("");
    setMax(600);
    setSort("popular");
    setFlashOnly(false);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
      <div className="mb-8">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold">
          The complete collection
        </p>
        <h1 className="font-serif text-4xl text-white sm:text-5xl">
          Find your new favourite.
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-6 text-gray-400">
          Explore premium pieces, refined essentials, and standout technology.
        </p>
      </div>
      <div className="mb-8 rounded-3xl border border-white/10 bg-white/[0.035] p-4 backdrop-blur sm:p-5">
        <div className="mb-4 flex items-center gap-2 text-sm font-medium text-gray-300">
          <SlidersHorizontal size={17} className="text-gold" />
          Refine your collection
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="relative">
            <span className="sr-only">Search products</span>
            <Search
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            />
            <input
              aria-label="Search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products"
              className={`${f} w-full pl-11`}
            />
          </label>
          <select
            aria-label="Category"
            value={cat}
            onChange={(e) => setCat(e.target.value)}
            className={f}
          >
            <option value="all">All categories</option>
            {cats.data?.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <select
            aria-label="Sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className={f}
          >
            <option value="popular">Most popular</option>
            <option value="newest">Newest</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
          <label className="flex h-12 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] px-3 text-sm text-gray-300">
            <span className="whitespace-nowrap">Up to ${max}</span>
            <input
              type="range"
              min="50"
              max="600"
              step="10"
              value={max}
              onChange={(e) => setMax(+e.target.value)}
              className="min-w-0 flex-1 accent-yellow-500"
            />
          </label>
        </div>
        {(cat !== "all" ||
          q ||
          max !== 600 ||
          sort !== "popular" ||
          flashOnly) && (
          <button
            onClick={clearFilters}
            className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-gold"
          >
            <X size={14} />
            Clear filters
          </button>
        )}
      </div>
      <div className="mb-4 flex items-center justify-between text-sm text-gray-400">
        <span>{items.length} curated products</span>
        <span className="hidden sm:inline">Premium quality, every time</span>
      </div>
      <ProductGrid items={items} loading={all.loading} error={all.error} />
    </div>
  );
}
