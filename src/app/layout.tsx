import type { Metadata } from "next";
import localFont from "next/font/local";
import { Plus_Jakarta_Sans, Silkscreen } from "next/font/google";
import { PublicLayoutGate } from "@/components/public/PublicLayoutGate";
import "./globals.css";

const salmont = localFont({
  src: "./fonts/Salmont.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-salmont",
  display: "swap",
});

const collisio = localFont({
  src: "./fonts/Collisio_Beta.otf",
  weight: "400",
  style: "normal",
  variable: "--font-collisio",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const silkscreen = Silkscreen({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-pixel",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tromagnon Records — Bogor Independent Record Label & Archive",
  description:
    "An independent net-record-label curating familiar sounds from Bogor, Indonesia — pressed to cassette, vinyl, and the open web.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${salmont.variable} ${collisio.variable} ${plusJakartaSans.variable} ${silkscreen.variable}`}
    >
      <body className="min-h-screen bg-[#F1F0EC] text-[#111111] font-sans antialiased selection:bg-[#31605A] selection:text-[#F1F0EC]">
        <PublicLayoutGate>{children}</PublicLayoutGate>
      </body>
    </html>
  );
}
