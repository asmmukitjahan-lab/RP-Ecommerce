import Link from "next/link";
export default function NotFound() {
  return (
    <div className="grid min-h-[60vh] place-items-center px-4 text-center">
      <div>
        <h1 className="font-serif text-6xl text-gold">404</h1>
        <p className="mt-3 text-gray-400">That page doesn't exist.</p>
        <Link
          href="/shop"
          className="mt-6 inline-block rounded-xl bg-gold px-6 py-3 font-semibold text-navy-900"
        >
          Back to shop
        </Link>
      </div>
    </div>
  );
}
