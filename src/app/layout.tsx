import type { Metadata } from "next";
import { Outfit, Open_Sans } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Element International Pre School | Give Your Child the Best Start",
  description: "Element International Pre School in Karanjade, Navi Mumbai, provides a safe, fun, and high-quality early education environment for children.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${openSans.variable} h-full antialiased`}
    >
      <body className="min-h-full font-open-sans text-stone-800">{children}</body>
    </html>
  );
}
