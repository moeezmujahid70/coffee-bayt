import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { I18nProvider } from "@/components/providers/I18nProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "Coffee Bayt | Halal Bagels, Waffles & Specialty Coffee",
  description:
    "Coffee Bayt is a halal cafe in Nuremberg serving specialty coffee, fresh bagels, waffles, cakes, and a warm, welcoming atmosphere.",
  metadataBase: new URL("https://coffeebayt.example"),
  icons: {
    icon: [
      { url: "/icon.png", sizes: "64x64", type: "image/png" },
      { url: "/brand/logo-mark.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/icon.png"],
  },
  openGraph: {
    title: "Coffee Bayt",
    description:
      "Where every bite feels like home. Halal bagels, waffles, cakes, and specialty coffee in Nuremberg.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfairDisplay.variable}`}>
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
