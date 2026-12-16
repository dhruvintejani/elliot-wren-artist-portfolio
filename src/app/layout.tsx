import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider";
import { ScrollProgress } from "@/components/scroll-progress";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"]
});

const sans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"]
});

export const metadata: Metadata = {
  title: "Elliot Wren — Singer, Performer & Storyteller",
  description: "The official home of Elliot Wren. Discover music, live performances, stories and upcoming appearances.",
  metadataBase: new URL("https://elliot-wren-artist-portfolio.vercel.app"),
  applicationName: "Elliot Wren",
  category: "music",
  openGraph: {
    title: "Elliot Wren — Singer, Performer & Storyteller",
    description: "Music made to move you. Moments made to stay.",
    siteName: "Elliot Wren",
    type: "website",
    locale: "en_GB",
    images: [
      {
        url: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=90",
        width: 1200,
        height: 630,
        alt: "Live audience beneath concert lights"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Elliot Wren — Singer, Performer & Storyteller",
    description: "Music made to move you. Moments made to stay.",
    images: ["https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=90"]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${sans.variable}`}><a className="skip-link" href="#main-content">Skip to content</a><ScrollProgress/><SmoothScrollProvider>{children}</SmoothScrollProvider></body>
    </html>
  );
}