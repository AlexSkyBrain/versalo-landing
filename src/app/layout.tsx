import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";

const siteUrl = "https://alexskybrain.github.io/versalo-landing";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sans = Figtree({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Versalo — Sell in 30 languages by Friday",
  description:
    "Versalo translates your Shopify store into 30 languages in one click so you can sell worldwide without a localization team.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Versalo — Sell in 30 languages by Friday",
    description:
      "One-click Shopify translation into 30 languages. Starter plan from $19/month.",
    siteName: "Versalo",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Versalo — Sell in 30 languages by Friday",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Versalo — Sell in 30 languages by Friday",
    description:
      "One-click Shopify translation into 30 languages. Starter plan from $19/month.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${sans.variable} antialiased`}>
        <script
          dangerouslySetInnerHTML={{
            __html: "window.dataLayer = window.dataLayer || [];",
          }}
        />
        {children}
      </body>
    </html>
  );
}
