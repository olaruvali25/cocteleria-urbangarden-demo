import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cocteleria-urban-garden.ro"),
  title: "Cocteleria Urban Garden | Rooftop Terrace Cluj-Napoca",
  description:
    "Rooftop bar Cluj-Napoca cu terasă panoramică, urban garden ambience, cocktailuri signature și seri memorabile deasupra orașului.",
  keywords: [
    "rooftop Cluj",
    "rooftop bar Cluj-Napoca",
    "terasă Cluj",
    "cocktail bar Cluj",
    "rooftop urban garden Cluj",
    "terasă panoramică Cluj",
  ],
  openGraph: {
    title: "Cocteleria Urban Garden | Rooftop Terrace Cluj-Napoca",
    description:
      "O experiență premium rooftop Cluj: natură urbană, cocktailuri signature și panorama orașului.",
    url: "https://cocteleria-urban-garden.ro",
    siteName: "Cocteleria Urban Garden",
    locale: "ro_RO",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro" className="scroll-smooth">
      <body
        suppressHydrationWarning
        className={`${cormorant.variable} ${manrope.variable} bg-sand-50 font-body text-charcoal-900 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
