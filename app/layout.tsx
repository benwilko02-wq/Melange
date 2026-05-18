import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Brand fonts: Fraunces (display serif) and Inter (body sans).
// Loaded as variable .woff2 files via next/font/local because the build
// environment has no outbound access to fonts.googleapis.com. The font
// families and CSS variable names match the Tailwind theme tokens.
const fraunces = localFont({
  src: [
    {
      path: "./fonts/Fraunces-Variable.woff2",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "./fonts/Fraunces-Italic-Variable.woff2",
      weight: "100 900",
      style: "italic",
    },
  ],
  display: "swap",
  variable: "--font-fraunces",
});

const inter = localFont({
  src: [
    {
      path: "./fonts/Inter-Variable.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://toorakcollective.com.au"),
  title:
    "The Toorak Collective \u2014 Curated share housing in Toorak 3142",
  description:
    "A Toorak address, designed interiors, and housemates you would actually choose. Curated share housing in Toorak 3142, for the price of a studio in a tower.",
  openGraph: {
    title:
      "The Toorak Collective \u2014 Curated share housing in Toorak 3142",
    description:
      "A Toorak address, designed interiors, and housemates you would actually choose. Curated share housing in Toorak 3142, for the price of a studio in a tower.",
    type: "website",
    locale: "en_AU",
    siteName: "The Toorak Collective",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "The Toorak Collective \u2014 Curated share housing in Toorak 3142",
    description:
      "A Toorak address, designed interiors, and housemates you would actually choose. Curated share housing in Toorak 3142, for the price of a studio in a tower.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${fraunces.variable} ${inter.variable} font-sans bg-bone text-ink antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
