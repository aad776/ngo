import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import { env } from "@/lib/env";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  title: {
    default: "Shehjaar Homes — Care & Welfare for Senior Citizens",
    template: "%s · Shehjaar Homes",
  },
  description:
    "Shehjaar Homes is a Section 8 not-for-profit working for the care and welfare of senior citizens across India, with centres in Haridwar, Pune, Bhubaneshwar and Faridabad.",
  keywords: ["old age home", "senior citizens", "elder care", "NGO India", "Shehjaar Homes", "Haridwar"],
  openGraph: {
    type: "website",
    siteName: "Shehjaar Homes",
    title: "Shehjaar Homes — Care & Welfare for Senior Citizens",
    description: "A loving home and community for senior citizens across India.",
    url: env.siteUrl,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand-500 focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
