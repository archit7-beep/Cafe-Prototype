import type { Metadata } from "next";
import { Outfit, Playfair_Display } from "next/font/google"; // Import Google Fonts
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import CartSidebar from "@/components/CartSidebar";

const outfit = Outfit({ subsets: ["latin"], variable: '--font-outfit' });
const playfair = Playfair_Display({ subsets: ["latin"], variable: '--font-playfair' });

export const metadata: Metadata = {
  title: "LUXE BREW — Artisan Coffee, Elevated",
  description: "Small-batch, single-origin coffee roasted with precision. Ethically sourced from 23 farms across Ethiopia, Colombia, and Guatemala. Est. 2019.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${outfit.variable} ${playfair.variable} antialiased`}>
        <CartProvider>
          {children}
          <CartSidebar />
        </CartProvider>
      </body>
    </html>
  );
}
