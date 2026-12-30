import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ShopProvider } from "./components/ShopContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Amrita — Natural Immune Defense Supplements",
  description:
    "Amrita makes precision immune supplements with bioavailable ingredients, made and shipped from Kanpur, Uttar Pradesh across India.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <ShopProvider>{children}</ShopProvider>
      </body>
    </html>
  );
}
