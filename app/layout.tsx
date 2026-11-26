import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./hero.css";

const thmanyah = localFont({
  src: [
    { path: "./fonts/thmanyahsans-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/thmanyahsans-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/thmanyahsans-Bold.woff2", weight: "700", style: "normal" },
    { path: "./fonts/thmanyahsans-Black.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-thmanyah",
  display: "swap",
});

export const metadata: Metadata = {
  title: "أووي! | كوكيز طرية ما تتقاومش",
  description:
    "أووي! كوكيز طرية ومليانة شوكولاتة، بتتخبز طازة كل يوم وبتوصلك لحد باب البيت.",
  icons: { icon: "/brand/app-icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#FFF7EC",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={thmanyah.variable}>
      <body>{children}</body>
    </html>
  );
}
