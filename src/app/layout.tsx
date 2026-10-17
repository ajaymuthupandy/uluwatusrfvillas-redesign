import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import Header from "@/components/Header";
import "./globals.css";

// The one typeface: the closest open match to the grotesque in the USV wordmark.
const brand = Bricolage_Grotesque({ variable: "--font-brand", subsets: ["latin"], axes: ["opsz", "wdth"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://uluwatusurfvillas.com"),
  title: {
    default: "Uluwatu Surf Villas | A Surfers Paradise in Bali",
    template: "%s | Uluwatu Surf Villas",
  },
  description:
    "Cliff front villas directly above the Uluwatu reef, with private beach stairs, complimentary boards, daily yoga, Mana restaurant and a concrete skate bowl.",
  icons: { icon: "/images/brand/cropped-LOGOGRAM-CIRCLE-ON-WHITE.png" },
  // Link previews (WhatsApp, Facebook, Slack, X…). Pages inherit this image; their own title/description are used.
  openGraph: {
    type: "website",
    siteName: "Uluwatu Surf Villas",
    locale: "en_GB",
    images: [{ url: "/images/home/1st-hero.jpg", width: 2048, height: 1364, alt: "Uluwatu Surf Villas on the cliff above the Uluwatu reef" }],
  },
  twitter: { card: "summary_large_image", images: ["/images/home/1st-hero.jpg"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${brand.variable}`}>
      <body className="antialiased">
        <Header />
        {children}
      </body>
    </html>
  );
}
