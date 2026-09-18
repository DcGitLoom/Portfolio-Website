import type { Metadata } from "next";
import { Noto_Sans_Devanagari, Noto_Sans_Gujarati } from "next/font/google";
import "../globals.css";

/**
 * A third root layout. The admin view keeps the portfolio's dark palette —
 * the default :root tokens, no theme class — because it is an internal tool,
 * not part of either public page. It does need the Indic faces, though: the
 * stories it reads back are written in Devanagari and Gujarati.
 */
const notoDevanagari = Noto_Sans_Devanagari({
  variable: "--font-noto-devanagari",
  subsets: ["devanagari"],
  display: "swap",
});

const notoGujarati = Noto_Sans_Gujarati({
  variable: "--font-noto-gujarati",
  subsets: ["gujarati"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Story submissions",
  // Private either way, but there is no reason for it to appear in an index.
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <html
      lang="en"
      className={`admin h-full antialiased ${notoDevanagari.variable} ${notoGujarati.variable}`}
    >
      <body className="min-h-full bg-bg text-fg">{children}</body>
    </html>
  );
}
