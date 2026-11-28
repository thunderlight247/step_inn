import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Nunito } from "next/font/google";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v14-appRouter";
import "./globals.css";
import AppContextProvider from "@/context/AppContext";
import SmoothScroll from "@/components/shared/SmoothScroll";
import MotionProvider from "@/components/shared/MotionProvider";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import AddToCartPopUp from "@/components/shared/AddToCartPopUp";
import ScrollToTop from "@/components/shared/ScrollToTop";
import SnackbarComponent from "@/components/shared/SnackbarComponent";
import LocalBusinessSchema from "@/components/seo/LocalBusinessSchema";
import { business } from "@/data/business";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-nunito",
});

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Step Inn Shopping Center | Grocery & Retail Store in Dormaa Ahenkro",
    template: "%s | Step Inn Shopping Center",
  },
  description:
    "Step Inn Shopping Center, opposite Presby Park in Dormaa Ahenkro, Ghana: fresh produce, groceries, baby & mother care, cosmetics, fashion, phones, electronics and home goods. Order on WhatsApp for in-store pickup or local delivery. Pay with cash, Mobile Money or NFC.",
  keywords: [
    "Step Inn",
    "Step Inn Shopping Center",
    "Dormaa Ahenkro supermarket",
    "grocery store Dormaa Ahenkro",
    "shopping center Dormaa Ahenkro",
    "Bono Region grocery",
    "Mobile Money supermarket Ghana",
    "Presby Park Dormaa",
  ],
  applicationName: business.legalName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GH",
    url: "/",
    siteName: business.legalName,
    title: "Step Inn Shopping Center | Grocery & Retail Store in Dormaa Ahenkro",
    description: business.description,
    images: [
      {
        url: "/images/store/storefront.jpg",
        width: 720,
        height: 405,
        alt: "Step Inn storefront, Dormaa Ahenkro",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Step Inn Shopping Center | Dormaa Ahenkro",
    description: business.tagline,
    images: ["/images/store/storefront.jpg"],
  },
  robots: { index: true, follow: true },
  other: {
    "geo.region": "GH-BO",
    "geo.placename": "Dormaa Ahenkro",
  },
};

export const viewport: Viewport = {
  themeColor: "#fafafa",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GH" className={nunito.variable}>
      <body className={`${nunito.className} min-w-[305px] bg-neutral-50 text-neutral-900 antialiased`}>
        <LocalBusinessSchema siteUrl={siteUrl} />
        <a
          href="#catalog"
          className="sr-only z-[100] rounded-full bg-neutral-900 px-4 py-2 text-sm font-bold text-neutral-50 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to catalog
        </a>
        <AppRouterCacheProvider>
          <MotionProvider>
            <SmoothScroll>
              <AppContextProvider>
                <Navbar />
                <AddToCartPopUp />
                <ScrollToTop />
                {children}
                <Footer />
                <SnackbarComponent />
              </AppContextProvider>
            </SmoothScroll>
          </MotionProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
