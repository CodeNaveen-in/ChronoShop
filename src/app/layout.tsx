import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { GameProvider } from "@/context/GameContext";
import { MainLayout } from "@/components/layout/main-layout";

export const metadata: Metadata = {
  title: "ChronoShop",
  description: "A watch shop simulation game.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
      </head>
      <body className="font-body antialiased bg-secondary">
        <GameProvider>
          <MainLayout>{children}</MainLayout>
        </GameProvider>
        <Toaster />
      </body>
    </html>
  );
}
