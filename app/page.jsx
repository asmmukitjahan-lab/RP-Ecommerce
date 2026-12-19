"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Truck,
  ShieldCheck,
  RotateCcw,
  Headphones,
  ArrowRight,
  ArrowUpRight,
  Sparkles as SparklesIcon,
} from "lucide-react";
import useAsync from "@/hooks/useAsync";
import {
  getCategories,
  getFlashSaleProducts,
  getBestSellingProducts,
  getNewArrivals,
} from "@/services/productService";
import ProductGrid from "@/components/ProductGrid";
const Hero3D = dynamic(() => import("@/components/Hero3D"), { ssr: false });
const Section = ({ title, href, right, children }) => (
  <section className="mx-auto max-w-7xl px-4 py-8 sm:py-10">
    <div className="mb-5 flex items-center justify-between gap-3">
      <h2 className="font-serif text-2xl text-white sm:text-3xl">{title}</h2>
      {right}
      {href && (
        <Link href={href} className="text-sm text-gold">
          View all
        </Link>
      )}
    </div>
    {children}
  </section>
);
function Countdown() {
  const [s, setS] = useState(8 * 3600);
  useEffect(() => {
    const t = setInterval(() => setS((x) => (x > 0 ? x - 1 : 8 * 3600)), 1000);
    return () => clearInterval(t);
  }, []);
  const f = (n) => String(n).padStart(2, "0");
  return (
    <span
      aria-label="Time left"
      className="rounded-lg bg-gold/10 px-3 py-1 font-mono text-gold"
    >
      {f((s / 3600) | 0)}:{f(((s % 3600) / 60) | 0)}:{f(s % 60)}
    </span>
  );
}
const feats = [
  [Truck, "Free shipping", "On orders over $200"],
  [ShieldCheck, "Secure payment", "Mock checkout demo"],
  [RotateCcw, "Easy returns", "30-day returns"],
  [Headphones, "24/7 support", "Always here to help"],
];
export default function Home() {
  const cats = useAsync(getCategories),
    flash = useAsync(getFlashSaleProducts),
    best = useAsync(() => getBestSellingProducts(8)),
    fresh = useAsync(() => getNewArrivals(4));
  const [done, setDone] = useState(false);
  return (
    <>
      <section className="relative h-[100svh] min-h-[680px] overflow-hidden bg-navy-950">
        <div className="absolute inset-0">
          <Hero3D />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_45%,transparent_0%,rgba(10,17,40,.15)_32%,rgba(10,17,40,.92)_78%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/70 via-transparent to-navy-950" />
        <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-7xl items-center px-4 pt-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-navy-950/55 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold backdrop-blur">
              <SparklesIcon size={15} />
              Curated premium collection
            </div>
            <h1 className="font-serif text-5xl font-bold leading-[0.92] text-white sm:text-7xl lg:text-[6.6rem]">
              Royal
              <span className="block text-gold">&amp; Premium</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-gray-300 sm:text-xl">
              An immersive shopping experience shaped for people who expect
              more from every detail.
            </p>
            <div className="pointer-events-auto mt-8 flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="group inline-flex h-[52px] items-center gap-3 rounded-full bg-gold px-6 font-semibold text-navy-900 shadow-[0_12px_45px_rgba(212,175,55,.22)] transition hover:-translate-y-1 hover:bg-[#f1d27a]"
              >
                Shop the collection
                <span className="grid h-8 w-8 place-items-center rounded-full bg-navy-900 text-gold transition group-hover:rotate-45">
                  <ArrowUpRight size={17} />
                </span>
              </Link>
              <a
                href="#categories"
                className="inline-flex h-[52px] items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 font-semibold text-white backdrop-blur transition hover:border-gold/60 hover:text-gold"
              >
                Explore categories
                <ArrowRight size={18} />
              </a>
            </div>
            <div className="mt-10 flex gap-8 text-sm text-gray-400">
              <span>
                <b className="block text-xl text-white">24/7</b>
                Premium support
              </span>
              <span>
                <b className="block text-xl text-white">30-day</b>
                Easy returns
              </span>
            </div>
          </motion.div>
        </div>
        <a
          href="#categories"
          aria-label="Scroll to categories"
          className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-gray-400 sm:flex"
        >
          Scroll
          <span className="h-8 w-px bg-gradient-to-b from-gold to-transparent" />
        </a>
      </section>
      <div id="categories">
        <Section title="Shop by category">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {cats.data?.map((c) => (
              <Link
                key={c.id}
                href={`/shop?cat=${c.id}`}
                className="group relative aspect-square overflow-hidden rounded-2xl"
              >
                <img
                  src={c.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition group-hover:scale-110"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950 p-3 font-medium text-white">
                  {c.name}
                </span>
              </Link>
            ))}
          </div>
        </Section>
      </div>
      <Section title="Flash sale" href="/shop" right={<Countdown />}>
        <ProductGrid {...flash} items={flash.data} />
      </Section>
      <Section title="Best sellers" href="/shop">
        <ProductGrid {...best} items={best.data} />
      </Section>
      <Section title="New arrivals" href="/shop">
        <ProductGrid {...fresh} items={fresh.data} />
      </Section>
      <Section title="Why RP">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {feats.map(([I, t, d]) => (
            <div
              key={t}
              className="rounded-2xl border border-white/10 bg-white/5 p-4"
            >
              <I className="text-gold" />
              <p className="mt-2 font-medium text-white">{t}</p>
              <p className="text-sm text-gray-400">{d}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Join the inner circle">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
          className="flex flex-col gap-3 sm:flex-row"
        >
          {done ? (
            <p className="text-gold">
              Subscribed. Watch your inbox for ROYAL10.
            </p>
          ) : (
            <>
              <input
                required
                type="email"
                aria-label="Email"
                placeholder="you@example.com"
                className="h-12 flex-1 rounded-xl border border-white/10 bg-white/5 px-4 outline-none focus:border-gold"
              />
              <button className="h-12 rounded-xl bg-gold px-6 font-semibold text-navy-900">
                Subscribe
              </button>
            </>
          )}
        </form>
      </Section>
    </>
  );
}
