import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { MotionRoot } from "@/components/motion/MotionRoot";
import "./globals.css";

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const title = "The Trendy Wreath House";
const description =
  "Luxury seasonal décor, bespoke custom designs, and full-scale residential and commercial installations throughout the year in The Woodlands and Greater Houston.";

export const metadata: Metadata = {
  metadataBase: new URL("https://thetrendywreathhouse.com"),
  title: {
    default: `${title} · Seasonal Décor & Residential & Commercial Installations`,
    template: `%s · ${title}`,
  },
  description,
  openGraph: {
    title: `${title} · Seasonal Décor & Luxury Installations`,
    description,
    type: "website",
    locale: "en_US",
    siteName: title,
    images: [
      {
        url: "/images/portfolio/img-0965.webp",
        width: 1290,
        height: 879,
        alt: "Bespoke blush, ivory, and champagne holiday mantel and salon installation by The Trendy Wreath House",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} · Seasonal Décor & Luxury Installations`,
    description,
    images: ["/images/portfolio/img-0965.webp"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jost.variable} ${cormorant.variable} h-full`}>
      <body className="min-h-full bg-ink text-ivory antialiased">
        <MotionRoot>{children}</MotionRoot>
      </body>
    </html>
  );
}
