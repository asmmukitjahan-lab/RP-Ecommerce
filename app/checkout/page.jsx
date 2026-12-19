"use client";
import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/utils/formatPrice";
export default function Checkout({ searchParams }) {
  const { items, subtotal, clear } = useCart();
  const [order, setOrder] = useState(null);
  const off = Number(searchParams?.off) || 0,
    d = subtotal * off,
    ship = subtotal - d >= 200 ? 0 : 15,
    total = subtotal - d + ship;
  if (order)
    return (
      <div className="px-4 py-24 text-center">
        <h1 className="font-serif text-3xl text-gold">Order confirmed</h1>
        <p className="mt-2 text-gray-300">
          Order {order} placed. This is a demo, so no payment was taken.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-block rounded-xl bg-gold px-6 py-3 font-semibold text-navy-900"
        >
          Keep shopping
        </Link>
      </div>
    );
  if (!items.length)
    return (
      <p className="py-24 text-center text-gray-400">Your cart is empty.</p>
    );
  const f = "h-12 w-full rounded-xl border border-white/10 bg-navy-800 px-3";
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setOrder("RP-" + Date.now().toString().slice(-6));
        clear();
      }}
      className="mx-auto grid max-w-5xl gap-8 px-4 py-8 md:grid-cols-2"
    >
      <div className="space-y-3">
        <h1 className="font-serif text-3xl text-white">Checkout</h1>
        <input
          required
          aria-label="Full name"
          placeholder="Full name"
          className={f}
        />
        <input
          required
          type="email"
          aria-label="Email"
          placeholder="Email"
          className={f}
        />
        <input
          required
          aria-label="Address"
          placeholder="Shipping address"
          className={f}
        />
        <input required aria-label="City" placeholder="City" className={f} />
        <select aria-label="Payment method" className={f}>
          <option>Cash on delivery (mock)</option>
          <option>Card (mock)</option>
          <option>Mobile wallet (mock)</option>
        </select>
      </div>
      <div className="h-fit rounded-2xl border border-white/10 bg-white/5 p-5">
        <h2 className="mb-3 font-medium text-white">Order summary</h2>
        {items.map((i) => (
          <p key={i.id} className="flex justify-between text-sm">
            <span>
              {i.name} x{i.qty}
            </span>
            <span>{formatPrice(i.price * i.qty)}</span>
          </p>
        ))}
        <p className="mt-3 flex justify-between border-t border-white/10 pt-3 text-lg font-semibold text-gold">
          <span>Total</span>
          <span>{formatPrice(total)}</span>
        </p>
        <button className="mt-4 h-12 w-full rounded-xl bg-gold font-semibold text-navy-900">
          Place order
        </button>
      </div>
    </form>
  );
}
