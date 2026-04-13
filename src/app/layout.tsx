import type { Metadata } from "next";
import {
  DM_Sans,
  Noto_Sans_JP,
  Zen_Old_Mincho,
  Cormorant_Garamond,
} from "next/font/google";
import "./globals.css";

// Widget / display font — Latin only, safe to preload. Japanese text falls
// through to Noto Sans JP below thanks to the CSS font-stack order.
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

// Japanese body font — preload disabled because Google Fonts does not expose
// a "japanese" subset, so preloading would download the full ~1MB file on
// every page. The font still loads on demand when referenced in CSS.
const notoSansJp = Noto_Sans_JP({
  weight: ["300", "400", "500", "700"],
  variable: "--font-noto",
  display: "swap",
  preload: false,
});

// Japanese serif used by the mesugaki character. Same preload caveat.
const zenOldMincho = Zen_Old_Mincho({
  weight: ["400", "700"],
  variable: "--font-zen",
  display: "swap",
  preload: false,
});

// English serif used by gothic / elegant characters.
const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pomodoro App",
  description: "VTuber-powered pomodoro timer with character cut-ins",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${dmSans.variable} ${notoSansJp.variable} ${zenOldMincho.variable} ${cormorantGaramond.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
