"use client";
import Link from "next/link";
import { useState } from "react";
import { Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/utils/formatPrice";

export default function Cart() {
  const { items, setQty, remove, subtotal } = useCart();
  const [code, setCode] = useState(""),
    [off, setOff] = useState(0),
    [msg, setMsg] = useState("");
  const apply = (e) => {
    e.preventDefault();
    const ok = code.trim().toUpperCase() === "ROYAL10";
    setOff(ok ? 0.1 : 0);
    setMsg(
      ok ? "ROYAL10 applied: 10% off." : "Code not recognised. Try ROYAL10.",
    );
  };
  const d = subtotal * off,
    ship = subtotal - d >= 200 ? 0 : 15,
    total = subtotal - d + ship;
  if (!items.length)
    return (
      <div className="px-4 py-24 text-center">
        <p className="text-gray-400">Your cart is empty.</p>
        <Link
          href="/shop"
          className="mt-5 inline-block rounded-xl bg-gold px-6 py-3 font-semibold text-navy-900"
        >
          Start shopping
        </Link>
      </div>
    );
  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <h1 className="mb-5 font-serif text-3xl text-white">Cart</h1>
        {items.map((i) => (
          <div
            key={i.id}
            className="mb-3 flex gap-3 rounded-2xl border border-white/10 bg-white/5 p-3"
          >
            <img
              src={i.image}
              alt=""
              className="h-20 w-20 rounded-xl object-cover sm:h-24 sm:w-24"
            />
            <div className="flex flex-1 flex-col justify-between">
              <p className="text-sm font-medium text-white sm:text-base">
                {i.name}
              </p>
              <p className="text-gold">{formatPrice(i.price)}</p>
              <div className="flex items-center gap-2">
                <button
                  aria-label="Decrease"
                  onClick={() => setQty(i.id, i.qty - 1)}
                  className="h-10 w-10 rounded-lg border border-white/20"
                >
                  -
                </button>
                <span>{i.qty}</span>
                <button
                  aria-label="Increase"
                  onClick={() => setQty(i.id, i.qty + 1)}
                  className="h-10 w-10 rounded-lg border border-white/20"
                >
                  +
                </button>
                <button
                  aria-label="Remove"
                  onClick={() => remove(i.id)}
                  className="ml-auto grid h-10 w-10 place-items-center text-red-400"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <aside className="h-fit rounded-2xl border border-white/10 bg-white/5 p-5">
        <form onSubmit={apply} className="mb-4 flex gap-2">
          <input
            aria-label="Coupon code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Coupon code"
            className="h-11 min-w-0 flex-1 rounded-xl border border-white/10 bg-navy-800 px-3 text-sm"
          />
          <button className="rounded-xl border border-gold px-4 text-gold">
            Apply
          </button>
        </form>
        {msg && <p className="mb-3 text-xs text-gray-400">{msg}</p>}
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between">
            <dt>Subtotal</dt>
            <dd>{formatPrice(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Discount</dt>
            <dd>-{formatPrice(d)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Shipping</dt>
            <dd>{ship ? formatPrice(ship) : "Free"}</dd>
          </div>
          <div className="flex justify-between border-t border-white/10 pt-2 text-lg font-semibold text-gold">
            <dt>Total</dt>
            <dd>{formatPrice(total)}</dd>
          </div>
        </dl>
        <Link
          href={`/checkout?off=${off}`}
          className="mt-5 block rounded-xl bg-gold py-3 text-center font-semibold text-navy-900"
        >
          Checkout
        </Link>
      </aside>
    </div>
  );
}
