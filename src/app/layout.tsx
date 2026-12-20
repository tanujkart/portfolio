import type { Metadata } from "next";
import { EB_Garamond } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const garamond = EB_Garamond({
  variable: "--font-garamond",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  // Without this, generated OG image URLs resolve against localhost:3000 and
  // every share card silently fails to load once deployed.
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000",
  ),
  title: {
    default: "Tanuj Karthikeyan",
    template: "%s",
  },
  description:
    "Tanuj Karthikeyan. Analyst at MoE Capital. Projects, reading list, and more.",
  openGraph: {
    type: "website",
    siteName: "Tanuj Karthikeyan",
    title: "Tanuj Karthikeyan",
    description:
      "Tanuj Karthikeyan. Analyst at MoE Capital. Projects, reading list, and more.",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "A golden sunset over Sausalito, California",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tanuj Karthikeyan",
    description:
      "Tanuj Karthikeyan. Analyst at MoE Capital. Projects, reading list, and more.",
    images: ["/og.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${garamond.variable} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
