import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider";
import { ScrollProgress } from "@/components/scroll-progress";

export const viewport: Viewport = {
  themeColor: "#242521",
};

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
  },
  twitter: {
    card: "summary_large_image",
    title: "Elliot Wren — Singer, Performer & Storyteller",
    description: "Music made to move you. Moments made to stay.",
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=DM+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body><a className="skip-link" href="#main-content">Skip to content</a><ScrollProgress/><SmoothScrollProvider>{children}</SmoothScrollProvider></body>
    </html>
  );
}