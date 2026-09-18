import type { Metadata } from "next";
import {
  Fraunces,
  Noto_Sans_Devanagari,
  Noto_Sans_Gujarati,
  Noto_Serif_Gujarati,
  Tiro_Devanagari_Hindi,
} from "next/font/google";
import { channel } from "@/lib/kahani";
import "../globals.css";

/**
 * A second root layout, separate from the portfolio's. The story page is a
 * different product with a different palette, typeface pairing, and no site
 * nav — nesting it under the portfolio shell would mean stripping that shell
 * back out on every render.
 */

// Display face. Fraunces covers Latin only, so two Indic serifs stand behind
// it in the stack: the browser falls through per glyph, which keeps Devanagari
// and Gujarati headings in a matching letterpress serif.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

const tiroHindi = Tiro_Devanagari_Hindi({
  variable: "--font-tiro-hindi",
  subsets: ["devanagari"],
  weight: ["400"],
  display: "swap",
});

const serifGujarati = Noto_Serif_Gujarati({
  variable: "--font-serif-gujarati",
  subsets: ["gujarati"],
  display: "swap",
});

// Body face. Both Noto faces carry Latin too, so English body text renders in
// the same family rather than dropping to a system font.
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
  title: `${channel.name} — send us your story`,
  description:
    "Submit a personal story anonymously, in Hindi, English or Gujarati. Selected stories are narrated for the YouTube channel and the contributor receives 25% of that video's ad revenue.",
  openGraph: {
    title: `${channel.name} — send us your story`,
    type: "website",
  },
};

export default function KahaniLayout({ children }: LayoutProps<"/kahani">) {
  return (
    // The theme class sits on <html>, not <body>: globals.css paints the html
    // element's own background during overscroll, and that rule reads --bg.
    <html
      lang="en"
      className={`kahani h-full antialiased ${fraunces.variable} ${tiroHindi.variable} ${serifGujarati.variable} ${notoDevanagari.variable} ${notoGujarati.variable}`}
    >
      <body className="min-h-full bg-bg text-fg">{children}</body>
    </html>
  );
}
