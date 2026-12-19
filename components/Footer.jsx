import Link from "next/link";
import RpLogo from "@/components/RpLogo";
export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-navy-950 px-4 py-10">
      <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <Link href="/" className="inline-block">
            <RpLogo />
          </Link>
          <p className="mt-2 text-sm text-gray-400">
            Shop the Best, Live the Premium Life.
          </p>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <Link href="/shop">Shop all</Link>
          <Link href="/wishlist">Wishlist</Link>
          <Link href="/cart">Cart</Link>
        </div>
        <p className="text-sm text-gray-500">
          Demo store with mock payments only. No real orders are processed.
        </p>
      </div>
      <p className="mt-8 text-center text-xs text-gray-500">
        &copy; 2026 RP. All rights reserved.
      </p>
    </footer>
  );
}
