import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { PROJECT } from "@/lib/project";
import { TrackingScripts } from "@/components/TrackingScripts";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0E0E0E",
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "https://arihantnagar.com")
  ),
  alternates: {
    canonical: "/",
  },
  title: `${PROJECT.name} by ${PROJECT.developer} | Luxury Residential Plots in Sarona, Raipur (NH-53)`,
  description:
    "Arihant Nagar — A Heaven on Highway. 20-acre gated residential plotted colony with 278 plots of 1,500 sq ft (30×50 ft) on Ring Road No. 1 (NH-53), Sarona, Raipur. Homes already built.",
  keywords: [
    "Arihant Nagar Raipur",
    "Arihant Associates Raipur",
    "Luxury residential plots Sarona Raipur",
    "Plots on NH-53 Raipur",
    "Ring Road No 1 plots Raipur",
    "1500 sq ft plots Raipur",
  ],
  openGraph: {
    title: `${PROJECT.name} — ${PROJECT.tagline} | Plots in Sarona, Raipur`,
    description:
      "20-acre developed residential plotted colony on Ring Road No. 1 (NH-53), Sarona, Raipur. Homes already built. 278 plots of 1,500 sq ft (30×50 ft). Book a free site visit.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/10-highway-avenue-golden.jpg",
        width: 1200,
        height: 675,
        alt: "Aerial view of Arihant Nagar tree-lined avenue and built residences on NH-53, Sarona, Raipur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROJECT.name} — ${PROJECT.tagline}`,
    description:
      "278 residential plots of 1,500 sq ft (30×50 ft) on Ring Road No. 1 (NH-53), Sarona, Raipur. Homes already built.",
    images: ["/images/10-highway-avenue-golden.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="bg-[#0E0E0E] text-[#F5F1EA] antialiased selection:bg-[#C8A96A] selection:text-[#0E0E0E]">
        <TrackingScripts />
        {children}
      </body>
    </html>
  );
}
