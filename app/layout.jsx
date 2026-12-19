import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
export const metadata = {
  title: "RP - Royal & Premium",
  description: "Shop the Best, Live the Premium Life.",
  applicationName: "RP",
  manifest: "/manifest.webmanifest",
  keywords: ["ecommerce", "premium shopping", "fashion", "electronics"],
  openGraph: {
    title: "RP - Royal & Premium",
    description: "Shop the Best, Live the Premium Life.",
    type: "website",
  },
};
export const viewport = { width: "device-width", initialScale: 1 };
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <WishlistProvider>
            <Navbar />
            <main>{children}</main>
            <Footer />
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
