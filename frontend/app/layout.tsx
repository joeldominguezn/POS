import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

const outfit = Outfit({
  subsets:["latin"]
})

export const metadata: Metadata = {
  title: "Pos - Next.js",
  description: "Pos - Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${outfit.className}`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
