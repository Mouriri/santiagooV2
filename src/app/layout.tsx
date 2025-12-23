import type { Metadata } from "next";
import { Outfit } from "next/font/google"; // Modern Google Font
import "./globals.css";
import "leaflet/dist/leaflet.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SantiaGoo | The Modern Camino de Santiago Companion",
  description: "Plan your Camino de Santiago journey with SantiaGoo. Interactive maps, live chat with pilgrims, accommodation bookings, and multilingual support.",
  keywords: ["Camino de Santiago", "Pilgrims", "Hiking", "Spain", "Saint James Way", "Hostels"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // We need to add padding-top to body or a wrapper to account for fixed navbar
  return (
    <html lang="en">
      <body className={outfit.className}>
        <Navbar />
        <main style={{ minHeight: '100vh', paddingTop: 'var(--header-height)' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
