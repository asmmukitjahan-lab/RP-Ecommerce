"use client";
import { createContext, useContext, useEffect, useState } from "react";
const Ctx = createContext(null);
export const useWishlist = () => useContext(Ctx);
export function WishlistProvider({ children }) {
  const [ids, setIds] = useState([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      setIds(JSON.parse(localStorage.getItem("rp-wish")) || []);
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) localStorage.setItem("rp-wish", JSON.stringify(ids));
  }, [ids, ready]);
  const toggle = (id) =>
    setIds((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));
  return (
    <Ctx.Provider value={{ ids, toggle, has: (id) => ids.includes(id) }}>
      {children}
    </Ctx.Provider>
  );
}
