import type { Metadata, Viewport } from "next";
import { Providers } from "@/components/providers";
import { AppShell } from "@/components/layout/app-shell";
import "./globals.css";

export const metadata: Metadata = {
  title: "EcoQazaqstan — Қазақстандағы экотуризм",
  description:
    "Қазақстан бойынша экотуризм: бес өңір, маршрут, карта, гид және экологиялық ережелер",
  manifest: "/manifest.json",
  appleWebApp: { capable: true, title: "EcoQazaqstan" },
};

export const viewport: Viewport = {
  themeColor: "#4A8699",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="kk" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
