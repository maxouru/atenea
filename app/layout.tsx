import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getSiteConfig } from "@/lib/api";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Atenea DecoHogar - Muebles Antiguos",
  description: "Descubrí nuestra colección única de muebles antiguos restaurados y originales.",
  keywords: "muebles antiguos, decoración, vintage, restauración, muebles usados",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const siteConfig = await getSiteConfig();

  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        <Providers>
          <Header config={siteConfig} />
          <main className="min-h-screen">{children}</main>
          <Footer config={siteConfig} />
        </Providers>
      </body>
    </html>
  );
}


