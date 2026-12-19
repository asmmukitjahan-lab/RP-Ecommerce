import ProductCard from "./ProductCard";
const Grid = ({ children }) => (
  <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
    {children}
  </div>
);
export default function ProductGrid({ items, loading, error }) {
  if (error)
    return (
      <p role="alert" className="text-red-400">
        {error}
      </p>
    );
  if (loading)
    return (
      <Grid>
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="aspect-[3/4] animate-pulse rounded-2xl bg-white/5"
          />
        ))}
      </Grid>
    );
  if (!items?.length)
    return (
      <p className="py-16 text-center text-gray-400">
        No products match. Try clearing a filter.
      </p>
    );
  return (
    <Grid>
      {items.map((p) => (
        <ProductCard key={p.id} p={p} />
      ))}
    </Grid>
  );
}
