import type { Metadata, Viewport } from "next";
import { Instrument_Serif, IBM_Plex_Mono, Manrope } from "next/font/google";
import { ThemeProvider } from "@/components/romish/theme-provider";
import "./globals.css";

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sublime-minerals.vercel.app"),
  title: "Romish Saleem | Sublime Minerals · Bukhari Enterprises · DOS Enterprises",
  description:
    "Romish Saleem is an entrepreneur and business leader from Abbottabad, Pakistan. Assistant Managing Director at Sublime Minerals, CEO at Bukhari Enterprises, Founder and CEO of DOS Enterprises, and General Secretary of the PPP Women's Wing, District Abbottabad.",
  keywords: [
    "Romish Saleem",
    "Sublime Minerals",
    "Bukhari Enterprises",
    "DOS Enterprises",
    "Daughter of Soil",
    "Abbottabad",
    "phosphate mines quarries",
    "PPP Women Wing Abbottabad",
    "entrepreneur Pakistan",
  ],
  authors: [{ name: "Romish Saleem" }],
  openGraph: {
    title: "Romish Saleem | Entrepreneur and business leader, Abbottabad",
    description:
      "Assistant MD at Sublime Minerals, CEO at Bukhari Enterprises, Founder and CEO of DOS Enterprises. On the record, from public profiles.",
    siteName: "Romish Saleem",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 512, height: 512 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Romish Saleem | Entrepreneur and business leader, Abbottabad",
    description:
      "Assistant MD at Sublime Minerals, CEO at Bukhari Enterprises, Founder and CEO of DOS Enterprises.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0e0d0a" },
    { media: "(prefers-color-scheme: light)", color: "#f5f2ea" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${instrument.variable} ${plexMono.variable} ${manrope.variable} font-sans antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
