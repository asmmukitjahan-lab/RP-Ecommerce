"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  Heart,
  ShoppingBag,
  Menu,
  X,
  Search,
  ArrowRight,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { searchProducts } from "@/services/productService";
import { formatPrice } from "@/utils/formatPrice";
import RpLogo from "@/components/RpLogo";

const links = [
  ["Home", "/"],
  ["Shop", "/shop"],
  ["New arrivals", "/shop?sort=newest"],
  ["Deals", "/shop?flash=true"],
  ["Wishlist", "/wishlist"],
  ["Cart", "/cart"],
];

function SearchBox() {
  const [q, setQ] = useState("");
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  const router = useRouter();

  const change = async (value) => {
    setQ(value);
    setError("");
    if (value.trim().length <= 1) {
      setResults([]);
      return;
    }

    try {
      setResults((await searchProducts(value.trim())).slice(0, 5));
    } catch (requestError) {
      setResults([]);
      setError(requestError.message);
    }
  };

  const submit = (event) => {
    event.preventDefault();
    if (!q.trim()) return;
    setResults([]);
    router.push(`/shop?q=${encodeURIComponent(q.trim())}`);
  };

  return (
    <form role="search" className="relative w-full" onSubmit={submit}>
      <Search
        size={16}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
      />
      <input
        aria-label="Search products"
        value={q}
        onChange={(event) => change(event.target.value)}
        placeholder="Search the collection"
        className="h-11 w-full rounded-full border border-white/10 bg-white/[0.06] pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-gold/60 focus:bg-white/[0.09]"
      />
      {(results.length > 0 || error) && (
        <div className="absolute z-50 mt-2 w-full overflow-hidden rounded-2xl border border-white/10 bg-navy-900/95 p-2 shadow-2xl backdrop-blur-xl">
          {error ? (
            <p role="alert" className="px-3 py-2 text-sm text-red-300">
              {error}
            </p>
          ) : (
            <ul>
              {results.map((product) => (
                <li key={product.id}>
                  <Link
                    onClick={() => {
                      setResults([]);
                      setQ("");
                    }}
                    href={`/product/${product.id}`}
                    className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-white/[0.07]"
                  >
                    <img
                      src={product.images[0]}
                      alt=""
                      className="h-11 w-11 rounded-lg object-cover"
                    />
                    <span className="min-w-0 flex-1">
                      <b className="block truncate text-sm font-medium text-white">
                        {product.name}
                      </b>
                      <span className="text-xs text-gold">
                        {formatPrice(product.discountPrice ?? product.price)}
                      </span>
                    </span>
                    <ArrowRight size={15} className="text-gray-500" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </form>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { count } = useCart();
  const { ids } = useWishlist();

  const Badge = ({ n }) =>
    n > 0 && (
      <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[10px] font-bold text-navy-900 shadow-lg">
        {n}
      </span>
    );

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-navy-950/75 backdrop-blur-2xl">
      <p className="bg-gradient-to-r from-[#9f7a12] via-gold to-[#9f7a12] px-3 py-1.5 text-center text-[11px] font-semibold tracking-wide text-navy-950">
        Free shipping over $200 &nbsp;•&nbsp; Use ROYAL10 for 10% off
      </p>
      <div className="mx-auto flex h-[72px] max-w-7xl items-center gap-3 px-4">
        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-white md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        <Link href="/" className="group flex items-center">
          <RpLogo className="transition group-hover:-translate-y-0.5" />
        </Link>
        <nav className="ml-5 hidden items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.04] p-1 md:flex">
          {links.slice(0, 4).map(([title, href]) => (
            <Link
              key={href}
              href={href}
              className={`relative rounded-full px-4 py-2 text-sm transition ${
                pathname === href ||
                (href === "/shop" && pathname === "/shop")
                  ? "bg-white/[0.09] text-gold"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              {title}
            </Link>
          ))}
        </nav>
        <div className="mx-3 hidden max-w-md flex-1 md:block">
          <SearchBox />
        </div>
        <div className="ml-auto flex items-center gap-2">
          <Link
            aria-label="Wishlist"
            href="/wishlist"
            className="relative grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-gray-200 transition hover:border-gold/40 hover:text-gold"
          >
            <Heart size={20} />
            <Badge n={ids.length} />
          </Link>
          <Link
            aria-label="Cart"
            href="/cart"
            className="relative grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-gray-200 transition hover:border-gold/40 hover:text-gold"
          >
            <ShoppingBag size={20} />
            <Badge n={count} />
          </Link>
        </div>
      </div>
      <div className="px-4 pb-3 md:hidden">
        <SearchBox />
      </div>
      {open && (
        <nav className="border-t border-white/10 bg-navy-950/95 px-4 py-3 backdrop-blur-xl md:hidden">
          {links.map(([title, href]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm ${
                pathname === href ? "bg-gold/10 text-gold" : "text-gray-200"
              }`}
            >
              {title}
              <ArrowRight size={16} />
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
