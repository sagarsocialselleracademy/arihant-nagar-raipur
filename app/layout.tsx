import type { Metadata, Viewport } from "next";
import { Jost } from "next/font/google";
import "./globals.css";
import { PROJECT } from "@/lib/project";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { CustomCursor } from "@/components/CustomCursor";
import { TrackingScripts } from "@/components/TrackingScripts";

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jost",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#6B2A5E",
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000")
  ),
  title: `${PROJECT.name} by ${PROJECT.developer} | Residential Plots in Sarona, Raipur (NH-53)`,
  description:
    "Arihant Nagar — A Heaven on Highway. 20-acre living residential plotted colony with 278 plots of 1,500 sq ft (30×50 ft) on Ring Road No. 1 (NH-53), Sarona, Raipur. Homes already built, Central Park, Temple, Club Arihant & Sport Arena.",
  keywords: [
    "Arihant Nagar Raipur",
    "Arihant Associates Raipur",
    "Residential plots Sarona Raipur",
    "Plots on NH-53 Raipur",
    "Ring Road No 1 plots Raipur",
    "1500 sq ft plots Raipur",
  ],
  openGraph: {
    title: `${PROJECT.name} — ${PROJECT.tagline} | Plots in Sarona, Raipur`,
    description:
      "20-acre developed residential plotted colony on Ring Road No. 1 (NH-53), Sarona, Raipur. Homes already built. 278 plots of 1,500 sq ft (30×50 ft). Book a free site visit today.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/01-hero-drone-colony-park.jpg",
        width: 1200,
        height: 900,
        alt: "Aerial drone view of Arihant Nagar residential colony and central park in Sarona, Raipur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROJECT.name} — ${PROJECT.tagline}`,
    description:
      "278 residential plots of 1,500 sq ft (30×50 ft) on Ring Road No. 1 (NH-53), Sarona, Raipur. Homes already built.",
    images: ["/images/01-hero-drone-colony-park.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jost.variable}>
      <body className="bg-[#FAF7F2] text-[#1E1E24] antialiased selection:bg-[#6B2A5E] selection:text-white">
        <TrackingScripts />
        <ScrollProgressBar />
        <CustomCursor />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
