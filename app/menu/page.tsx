import type { Metadata } from "next";
import MenuSection from "@/components/sections/Menu";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Browse our carefully curated menu featuring appetizers, mains, desserts, and beverages crafted with the finest ingredients.",
  openGraph: {
    title: "Menu | La Maison",
    description:
      "Browse our carefully curated menu featuring appetizers, mains, desserts, and beverages.",
  },
};

export default function MenuPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <MenuSection />
      </main>
      <Footer />
    </>
  );
}
