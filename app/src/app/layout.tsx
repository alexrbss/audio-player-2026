import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Audio Player",
  description: "Player de áudio com playlist, controle de volume, velocidade e mais.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
