import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-heading",
});
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "AAYAM INTERIO | Premium Interior Design & Turnkey Execution",
  description:
    "AAYAM INTERIO transforms dimensions, spaces, materials, and architecture into thoughtfully designed environments for corporate and premium residential spaces.",
  keywords: [
    "Interior designers",
    "Corporate interior designers",
    "Office interior designers",
    "Residential interior designers",
    "Turnkey interior contractors",
    "Commercial interior design",
    "Interior design company",
    "Office interior design",
  ],
  openGraph: {
    title: "AAYAM INTERIO | Designing Dimensions",
    description: "Premium architectural interior design and turnkey execution.",
    type: "website",
    locale: "en_US",
    siteName: "AAYAM INTERIO",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${cormorant.variable} ${dmSans.variable}`}
        suppressHydrationWarning
      >
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
