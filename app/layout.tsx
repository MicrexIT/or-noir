import type { Metadata } from "next";
import { Bodoni_Moda, Geist } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const editorial = Bodoni_Moda({
  variable: "--font-editorial",
  subsets: ["latin"],
  display: "swap",
});

const sans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const base = new URL(`${protocol}://${host}`);

  return {
    metadataBase: base,
    title: "OR NOIR — Private Coffee",
    description: "OR NOIR is not sold. It is offered.",
    openGraph: {
      title: "OR NOIR",
      description: "OR NOIR is not sold. It is offered.",
      type: "website",
      images: [{ url: new URL("/og.png", base), width: 1200, height: 630, alt: "OR NOIR" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "OR NOIR",
      description: "OR NOIR is not sold. It is offered.",
      images: [new URL("/og.png", base)],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${editorial.variable} ${sans.variable}`}>{children}</body>
    </html>
  );
}
