"use client";
import { createContext, useContext, useEffect, useState } from "react";
const Ctx = createContext(null);
export const useCart = () => useContext(Ctx);
export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      setItems(JSON.parse(localStorage.getItem("rp-cart")) || []);
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) localStorage.setItem("rp-cart", JSON.stringify(items));
  }, [items, ready]);
  const add = (p, qty = 1) =>
    setItems((c) =>
      c.find((i) => i.id === p.id)
        ? c.map((i) => (i.id === p.id ? { ...i, qty: i.qty + qty } : i))
        : [
            ...c,
            {
              id: p.id,
              name: p.name,
              image: p.images[0],
              price: p.discountPrice ?? p.price,
              qty,
            },
          ],
    );
  const setQty = (id, q) =>
    setItems((c) =>
      q < 1
        ? c.filter((i) => i.id !== id)
        : c.map((i) => (i.id === id ? { ...i, qty: q } : i)),
    );
  const remove = (id) => setItems((c) => c.filter((i) => i.id !== id));
  const count = items.reduce((s, i) => s + i.qty, 0),
    subtotal = items.reduce((s, i) => s + i.qty * i.price, 0);
  return (
    <Ctx.Provider
      value={{
        items,
        add,
        setQty,
        remove,
        clear: () => setItems([]),
        count,
        subtotal,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}
